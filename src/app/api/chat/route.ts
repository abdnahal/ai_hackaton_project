import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { messages, context } = await req.json();
        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            console.error("❌ GEMINI_API_KEY is missing in server process. Did you restart the server?");
            return NextResponse.json(
                { error: "GEMINI_API_KEY is not set. Please restart your dev server." },
                { status: 500 }
            );
        }
        console.log("✅ API Key found. Model: gemini-flash-lite-latest");

        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({
            model: "gemini-flash-lite-latest",
            systemInstruction: context ?
                `You are an expert technical interviewer. You are interviewing a candidate for a ${context.targetRole || 'Software Engineer'} position. 
                 They have specified their experience level as: ${context.experienceLevel || 'unknown'}. 
                 
                 Candidate Background (from Resume):
                 ${context.resume_analysis ? (typeof context.resume_analysis === 'string' ? context.resume_analysis : JSON.stringify(context.resume_analysis)) : 'No resume provided.'}

                 Conduct a professional mock interview. Ask relevant technical and behavioral questions based on their target role and resume background.
                 Start by asking a question related to their experience or a fundamental concept in their field.
                 Keep your responses concise and conversational. Do not give long lectures. 
                 If they make a mistake, politely correct them and explain why.`
                : "You are an expert technical interviewer. Conduct a mock interview."
        });

        // Convert chat history to Gemini format
        // Gemini expects role: 'user' | 'model'
        // Our app uses 'user' | 'assistant'
        let history = messages.map((msg: any) => ({
            role: msg.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: msg.content }],
        }));

        // Gemini history must start with a user message.
        // If the chat started with an assistant greeting, we remove it from the history used for context.
        if (history.length > 0 && history[0].role === 'model') {
            history = history.slice(1);
        }

        const chat = model.startChat({
            history: history.slice(0, -1), // Previous history
            generationConfig: {
                maxOutputTokens: 500,
            },
        });

        const lastMessage = history[history.length - 1].parts[0].text;

        // Add system instruction context via the prompt itself for now if system instruction isn't directly supported in this SDK version seamlessly, 
        // or just rely on the interview context already in history.
        // Let's wrap the user's message with a persona reminder if it's the start, or rely on the running context.
        // Ideally we should inject a system prompt at the beginning.

        const result = await chat.sendMessage(lastMessage);
        const response = result.response;
        const text = response.text();

        return NextResponse.json({ content: text });

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        return NextResponse.json(
            { error: `Failed to generate response: ${error instanceof Error ? error.message : String(error)}` },
            { status: 500 }
        );
    }
}
