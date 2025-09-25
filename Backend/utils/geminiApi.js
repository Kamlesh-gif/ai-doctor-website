// Minimal Gemini API wrapper (mock if no API key)
const fetch = require('node-fetch'); // install: npm i node-fetch@2

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

async function getGeminiResponse(prompt) {
    // If you don’t have an API key, return a mock response
    if (!GEMINI_API_KEY) {
        return `1. **Flu:** Common viral infection causing fever, cough, sore throat.
2. **Common Cold:** Mild viral infection causing sneezing, runny nose, fatigue.`;
    }

    // Real Gemini API call
    const url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";

    const res = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-Goog-Api-Key': GEMINI_API_KEY
        },
        body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }]
        })
    });

    const data = await res.json();
    return data.candidates[0].content.parts[0].text;
}

module.exports = { getGeminiResponse };
