const { GoogleGenerativeAI } = require('@google/generative-ai');
const fs = require('fs');
const path = require('path');

const envPath = path.resolve(__dirname, '.env');
const envContent = fs.readFileSync(envPath, 'utf8');

const envVars = {};
envContent.split('\n').forEach(line => {
    const [key, value] = line.split('=');
    if (key && value) {
        envVars[key.trim()] = value.trim();
    }
});

const genAI = new GoogleGenerativeAI(envVars.GEMINI_API_KEY);

async function testModel(modelName) {
    console.log(`Testing ${modelName}...`);
    try {
        const model = genAI.getGenerativeModel({ model: modelName });
        const result = await model.generateContent('hi');
        console.log(`✅ ${modelName} works!`);
        return true;
    } catch (e) {
        if (e.message.includes('429')) {
            console.log(`⚠️ ${modelName} hit QUOTA: ${e.message.split(']')[1] || e.message}`);
        } else if (e.message.includes('404')) {
            console.log(`❌ ${modelName} NOT FOUND`);
        } else {
            console.log(`❓ ${modelName} error: ${e.message}`);
        }
        return false;
    }
}

async function runTests() {
    const models = [
        'gemini-2.0-flash',
        'gemini-2.0-flash-lite',
        'gemini-flash-lite-latest',
        'gemini-2.0-flash-001'
    ];

    for (const m of models) {
        await testModel(m);
        console.log('---');
    }
}

runTests();
