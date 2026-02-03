const ELEVENLABS_API_KEY = process.env.NEXT_PUBLIC_ELEVENLABS_API_KEY;
const VOICE_ID = '21m00Tcm4TlvDq8ikWAM'; // Rachel

export async function textToSpeech(text: string): Promise<ArrayBuffer | null> {
    if (!ELEVENLABS_API_KEY) {
        console.warn('ElevenLabs API Key is missing');
        return null;
    }

    try {
        const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'xi-api-key': ELEVENLABS_API_KEY,
            },
            body: JSON.stringify({
                text,
                model_id: 'eleven_multilingual_v2',
                voice_settings: {
                    stability: 0.5,
                    similarity_boost: 0.75,
                },
            }),
        });

        if (!response.ok) {
            const errData = await response.json().catch(() => ({}));
            throw new Error(`ElevenLabs API Error: ${response.status} ${errData.detail?.status || response.statusText}`);
        }

        return await response.arrayBuffer();
    } catch (error) {
        console.error('Error fetching TTS:', error);
        return null;
    }
}
