document.addEventListener('DOMContentLoaded', function () {
    fetch('https://localhost:7059/api/Invoice')
        .then(response => {
            return response.json();
        })
        .then(data => {
            const items = data &&  Array.isArray(data) ? data : []
            if (items.length === 0) {
                document.getElementById('invoice-container').innerText = 'No invoice items found.';
                return;
            }

            let html = '<ul>';
            items.forEach(item => {
                html += `<li>${item.name} - $${item.price}</li>`;
            });
            html += '</ul>';
            document.getElementById('invoice-container').innerHTML = html;
        })
        .catch(er => console.error('Failed to load invoice:', er));
});