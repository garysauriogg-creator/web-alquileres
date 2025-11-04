// Definimos las zonas iniciales 
const zonasPorCategorias = {
    alquileres: ['Pampahasi', 'San Antonio', 'Villa Copacabana', 'Villa Armonia', 'Kupini', 'Centro Ciudad', 'Villa Fatima'],
    anticretico: ['Pampahasi', 'San Antonio', 'Villa Copacabana', 'Villa Armonia', 'Kupini', 'Centro Ciudad', 'Villa Fatima'],
    tiendas: ['Pampahasi', 'San Antonio', 'Villa Copacabana', 'Villa Armonia', 'Kupini', 'Centro Ciudad', 'Villa Fatima'],
    casas: ['Pampahasi', 'San Antonio', 'Villa Copacabana', 'Villa Armonia', 'Kupini', 'Centro Ciudad', 'Villa Fatima'],
};

//Capturamos la categoria desde la URL
const params = new URLSearchParams(window.location.search);
const categoria = params.get('categoria');

//Contenedor donde mostraremos las zonas
const contenedor = document.getElementById('zonas-container');

//Funcion para mostrar las zonas 
function mostrarZonas() {
    if(!categoria||!zonasPorCategoria[categoria]) {
        contenedor.innerHTML = '<p>No hay categorias para esta zona.</p>';
        return;
    }

    zonasPorCategoria[categoria].forEach(zona =>{
        const div = document.createElement('div');
        div.textContent = zona;
        div.style.margin = '10px 0';
        div.style.fontSize = '20px';
        div.style.cursor = 'pointer';
        div.style.padding = '10px 20px';
        div.style.background = 'rgba(0,0,0,0.1)';
        div.style.borderRadius = '8px';
        div.onclick = () => {
            alert(`Aquí podrías ir a la página específica de ${zona} (${categoria})`);
        };
        contenedor.appendChild(div);
    });
}

mostrarZonas();