export interface Message {
    role: 'user' | 'assistant';
    content: string;
}

export interface InterviewSession {
    id: string;
    role: string;
    messages: Message[];
    score?: number;
}

const QUESTIONS = [
    "Tell me about a challenging project you worked on.",
    "How do you handle conflicts within a team?",
    "Explain the difference between SQL and NoSQL databases.",
    "What is your greatest weakness?",
    "Describe a time you failed and what you learned."
];

export async function sendInterviewMessage(history: Message[], context?: any): Promise<Message> {
    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ messages: history, context }),
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            console.error('Server Error:', errorData);
            throw new Error(errorData.error || 'Network response was not ok');
        }

        const data = await response.json();
        return { role: 'assistant', content: data.content };
    } catch (error) {
        console.error('Error sending message:', error);
        return { role: 'assistant', content: `Error: ${error instanceof Error ? error.message : String(error)}` };
    }
}
