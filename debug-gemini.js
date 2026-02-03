const { GoogleGenerativeAI } = require("@google/generative-ai");
const fs = require('fs');
const path = require('path');

async function testGemini() {
    console.log("Starting Gemini Debug Script...");

    // 1. Check .env file
    const envPath = path.resolve(__dirname, '.env');
    if (!fs.existsSync(envPath)) {
        console.error("❌ ERROR: .env file not found at", envPath);
        return;
    }
    console.log("✅ .env file found.");

    // 2. Read API Key manually to avoid dotenv dependency issues for this test
    const envContent = fs.readFileSync(envPath, 'utf-8');
    const match = envContent.match(/GEMINI_API_KEY=(.*)/);
    const apiKey = match ? match[1].trim() : null;

    if (!apiKey || apiKey === 'YOUR_API_KEY_HERE') {
        console.error("❌ ERROR: GEMINI_API_KEY is missing or set to default placeholder.");
        console.log("Current value found:", apiKey);
        return;
    }
    console.log("✅ API Key found (starts with):", apiKey.substring(0, 5) + "...");

    // 3. Test API Call
    try {
        console.log("Attempting to connect to Gemini API...");
        const genAI = new GoogleGenerativeAI(apiKey);
        // List models
        const models = await genAI.getGenerativeModel({ model: "gemini-pro" }).apiKey; // Hack to get access if needed, but SDK has a manager.
        // Actually, let's use the explicit manager if possible, or just trying a different fetch.
        // The SDK exposes GoogleGenerativeAI.

        // Let's try raw fetch to list models to be 100% sure what's going on
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
        if (!response.ok) {
            throw new Error(`ListModels failed: ${response.status} ${response.statusText}`);
        }
        const data = await response.json();
        console.log("✅ Available Models:");
        if (data.models) {
            data.models.forEach(m => {
                if (m.supportedGenerationMethods && m.supportedGenerationMethods.includes('generateContent')) {
                    console.log(`- ${m.name} (${m.displayName})`);
                }
            });
        } else {
            console.log("No models found in response:", JSON.stringify(data));
        }

        // Try one more common one just in case
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
        const result = await model.generateContent("Test");
        console.log("✅ gemini-2.5-flash worked!");

    } catch (error) {
        console.error("❌ API Call FAILED:");
        console.error(error.message);
    }
}

testGemini();
