const ACCESS_KEY = 'OSqGJd42XTLXbRQAnD7PnP262zmk-H-Uq1OFS56Z2GY'; 
const gridContainer = document.getElementById('grid-container');
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');


searchForm.addEventListener('submit', function(e) {
    e.preventDefault(); 
    const query = searchInput.value.trim();
    
    if (query !== '') {
        buscarImagenes(query);
    }
});


async function buscarImagenes(categoria) {
    const url = `https://api.unsplash.com/search/photos?page=1&query=${categoria}&client_id=${ACCESS_KEY}&per_page=20`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('Error al conectar con la API de Unsplash');
        }

        const data = await response.json();
        gridContainer.innerHTML = '';

        if (data.results.length === 0) {
            gridContainer.innerHTML = `<p style="grid-column: 1/-1; text-align: center; font-size: 18px; color: #555;">No encontramos imágenes para "${categoria}". Intenta otra palabra.</p>`;
            return;
        }

        data.results.forEach(photo => renderizarTarjeta(photo));

    } catch (error) {
        console.error('Hubo un problema:', error);
        alert('No se pudieron cargar las imágenes de la API. Verifica tu API Key.');
    }
}


function renderizarTarjeta(photo) {
    const pinCard = document.createElement('div');
    pinCard.classList.add('pin-card');

    pinCard.innerHTML = `
        <img src="${photo.urls.small}" alt="${photo.alt_description || 'Pin'}">
        <div class="overlay">
            <button class="save-btn">Guardar</button>
        </div>
    `;

    gridContainer.appendChild(pinCard);
}