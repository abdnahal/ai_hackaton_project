'use client';

import { useState, useRef, useEffect } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { sendInterviewMessage, type Message } from '@/lib/interview-bot';
import { textToSpeech } from '@/lib/elevenlabs';

// Add type definition for SpeechRecognition
interface IWindow extends Window {
    webkitSpeechRecognition: any;
    SpeechRecognition: any;
}


export default function InterviewPage() {
    const [messages, setMessages] = useState<Message[]>([
        { role: 'assistant', content: "Hello! I'm your AI interviewer. Ready to start?" }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);
    const audioContextRef = useRef<AudioContext | null>(null);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const recognitionRef = useRef<any>(null);
    const [userProfile, setUserProfile] = useState<any>(null);

    useEffect(() => {
        const stored = localStorage.getItem('userProfile');
        if (stored) {
            setUserProfile(JSON.parse(stored));
        }
    }, []);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const { webkitSpeechRecognition, SpeechRecognition } = window as unknown as IWindow;
            const SpeechRecognitionConstructor = SpeechRecognition || webkitSpeechRecognition;

            if (SpeechRecognitionConstructor) {
                const recognition = new SpeechRecognitionConstructor();
                recognition.continuous = false;
                recognition.interimResults = false;
                recognition.lang = 'en-US';

                recognition.onstart = () => setIsListening(true);
                recognition.onend = () => setIsListening(false);
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                recognition.onresult = (event: any) => {
                    const transcript = event.results[0][0].transcript;
                    setInput((prev) => prev + (prev ? ' ' : '') + transcript);
                };

                recognitionRef.current = recognition;
            }
        }
    }, []);

    const toggleListening = () => {
        if (!recognitionRef.current) {
            alert('Speech recognition is not supported in this browser.');
            return;
        }

        if (isListening) {
            recognitionRef.current.stop();
        } else {
            recognitionRef.current.start();
        }
    };

    const playAudio = async (text: string) => {
        if (isMuted) return;

        try {
            console.log("Speaking: ", text);
            const audioData = await textToSpeech(text);
            if (!audioData) {
                alert('TTS Failed: No audio data received. Check console and ensure your API key is valid and server is restarted.');
                return;
            }

            if (!audioContextRef.current) {
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
            }

            const audioContext = audioContextRef.current;

            // Browsers require a user gesture to start/resume AudioContext
            if (audioContext.state === 'suspended') {
                await audioContext.resume();
            }

            audioContext.decodeAudioData(audioData, (buffer) => {
                const source = audioContext.createBufferSource();
                source.buffer = buffer;
                source.connect(audioContext.destination);
                source.start(0);
            }, (err) => {
                console.error("Audio decode error:", err);
                alert("Audio decode error: " + err.message);
            });
        } catch (err: any) {
            console.error('Playback error:', err);
            alert('Playback error: ' + err.message);
        }
    };

    const handleSend = async () => {
        if (!input.trim()) return;

        const newMsg: Message = { role: 'user', content: input };
        const newHistory = [...messages, newMsg];
        setMessages(newHistory);
        setInput('');
        setLoading(true);

        const response = await sendInterviewMessage(newHistory, userProfile);
        setMessages([...newHistory, response]);
        setLoading(false);

        // Play TTS
        playAudio(response.content);
    };

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', height: 'calc(100vh - 140px)', display: 'flex', flexDirection: 'column' }}>
            <header style={{ marginBottom: '1rem' }}>
                <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>AI Mock Interview</h1>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                    <p style={{ color: 'hsl(var(--foreground), 0.7)' }}>Practice behavioral and technical questions.</p>
                    <Button variant="ghost" size="sm" onClick={() => setIsMuted(!isMuted)}>
                        {isMuted ? '🔇 Muted' : '🔊 Sound On'}
                    </Button>
                </div>
            </header>

            <Card style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: 0 }}>
                {/* Chat Area */}
                <div ref={scrollRef} style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {messages.map((msg, i) => (
                        <div
                            key={i}
                            style={{
                                alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                                maxWidth: '85%',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '0.5rem'
                            }}
                        >
                            <div
                                style={{
                                    padding: '1.25rem',
                                    borderRadius: '1.25rem',
                                    backgroundColor: msg.role === 'user' ? 'hsl(var(--primary))' : 'hsl(var(--card))',
                                    color: msg.role === 'user' ? 'hsl(var(--primary-foreground))' : 'hsl(var(--foreground))',
                                    borderBottomRightRadius: msg.role === 'user' ? '4px' : '1.25rem',
                                    borderBottomLeftRadius: msg.role === 'assistant' ? '4px' : '1.25rem',
                                    border: msg.role === 'assistant' ? '1px solid hsl(var(--border))' : 'none',
                                    boxShadow: msg.role === 'assistant' ? '0 4px 15px rgba(0,0,0,0.05)' : 'none',
                                    fontSize: '1rem',
                                    lineHeight: 1.5
                                }}
                            >
                                {msg.content}
                            </div>

                            {msg.role === 'assistant' && (
                                <div style={{ display: 'flex', gap: '0.5rem', marginLeft: '0.5rem' }}>
                                    <button
                                        onClick={() => playAudio(msg.content)}
                                        style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', opacity: 0.6, transition: 'opacity 0.2s' }}
                                        onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                                        onMouseLeave={(e) => e.currentTarget.style.opacity = '0.6'}
                                        title="Speak answer"
                                    >
                                        🔊
                                    </button>
                                    <button
                                        style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', opacity: 0.6, transition: 'opacity 0.2s' }}
                                        onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                                        onMouseLeave={(e) => e.currentTarget.style.opacity = '0.6'}
                                        title="Helpful"
                                    >
                                        👍
                                    </button>
                                    <button
                                        style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1rem', opacity: 0.6, transition: 'opacity 0.2s' }}
                                        onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                                        onMouseLeave={(e) => e.currentTarget.style.opacity = '0.6'}
                                        title="Not helpful"
                                    >
                                        👎
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
                    {loading && (
                        <div style={{ alignSelf: 'flex-start', padding: '1rem', backgroundColor: 'hsl(var(--secondary))', borderRadius: '1rem', borderBottomLeftRadius: '4px' }}>
                            <span className="dot-flashing">Thinking...</span>
                        </div>
                    )}
                </div>

                {/* Input Area */}
                <div style={{ padding: '1rem', borderTop: '1px solid hsl(var(--border))', display: 'flex', gap: '1rem' }}>
                    <input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Type your answer..."
                        style={{
                            flex: 1,
                            backgroundColor: 'transparent',
                            border: '1px solid hsl(var(--input))',
                            borderRadius: 'var(--radius)',
                            padding: '0.75rem',
                            color: 'hsl(var(--foreground))',
                            outline: 'none'
                        }}
                    />
                    <Button
                        variant="ghost"
                        onClick={toggleListening}
                        className={isListening ? 'animate-pulse text-red-500' : ''}
                        title="Click to speak"
                    >
                        {isListening ? '🔴 Listening...' : '🎤'}
                    </Button>
                    <Button onClick={handleSend} disabled={loading}>Send</Button>
                </div>
            </Card>
        </div>
    );
}
