const { getGeminiResponse } = require('../utils/geminiApi');

exports.suggestDisease = async (req, res) => {
    try {
        let { symptoms } = req.body;

        if (!Array.isArray(symptoms)) {
            symptoms = typeof symptoms === 'string'
                ? symptoms.split(',').map(s => s.trim())
                : [String(symptoms)];
        }

        const prompt = `Suggest possible diseases with short descriptions for symptoms: ${symptoms.join(', ')}`;

        const geminiText = await getGeminiResponse(prompt);

        const recommendations = [];
        const lines = geminiText.split('\n');

        lines.forEach(line => {
            const match = line.match(/^\d+\.\s+\*\*(.+?)\*\*:(.+)$/);
            if (match) {
                recommendations.push({
                    name: match[1].trim(),
                    description: match[2].trim()
                });
            }
        });

        res.json({ success: true, recommendations, rawText: geminiText });
    } catch (err) {
        console.error('Error in suggestDisease:', err);
        res.status(500).json({ success: false, message: 'Internal server error' });
    }
};
