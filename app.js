document.getElementById('symptomForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        location: formData.get('location'),
        symptoms: formData.get('symptoms').split(',').map(s => s.trim())
    };

    const resultsDiv = document.getElementById('results');
    resultsDiv.innerHTML = "<p>Loading recommendations...</p>";

    try {
        const response = await fetch('/api/diseases/suggest', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        const result = await response.json();
        resultsDiv.innerHTML = '';

        if (result.success && result.recommendations.length > 0) {
            result.recommendations.forEach(disease => {
                const div = document.createElement('div');
                div.classList.add('disease-card');
                div.innerHTML = `
                    <h3>${disease.name}</h3>
                    <p>${disease.description}</p>
                `;
                resultsDiv.appendChild(div);
            });
        } else if (result.rawText) {
            resultsDiv.innerHTML = `<pre>${result.rawText}</pre>`;
        } else {
            resultsDiv.innerHTML = '<p>No recommendations found.</p>';
        }
    } catch (error) {
        console.error('Error fetching recommendations:', error);
        resultsDiv.innerHTML = '<p>Error fetching recommendations. Try again later.</p>';
    }
});
