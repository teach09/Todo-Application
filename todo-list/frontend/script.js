const backendUrl = 'http://localhost:3000';

async function callApi() {
    try {
        const res = await axios.get(`${backendUrl}/hello`);
        document.getElementById('response').textContent = res.data.message;
    } catch (err) {
        console.error('Failed to fetch:', err);
        document.getElementById('response').textContent = 'Error calling backend';
    }
}