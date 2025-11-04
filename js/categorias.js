//MUESTRA ZONAS POR CATEGORIA

//Zonas por categoria
const zonasPorCategoria = {
    alquileres: ['Pampahasi', 'San Antonio', 'Villa Copacaba', 'Villa Armonia', 'Kupini', 'Centro Ciudad', 'Villa Fatima', 'Obrajes'],
    anticretico: ['Pampahasi', 'San Antonio', 'Villa Copacaba', 'Villa Armonia', 'Kupini', 'Centro Ciudad', 'Villa Fatima'],
    tiendas: ['Pampahasi', 'San Antonio', 'Villa Copacaba', 'Villa Armonia', 'Kupini', 'Centro Ciudad', 'Villa Fatima'],
    casas: ['Pampahasi', 'San Antonio', 'Villa Copacaba', 'Villa Armonia', 'Kupini', 'Centro Ciudad', 'Villa Fatima'],
};

//Aqui se carga la categoria desde html
//ejemplo: <body data-categoria = "alquileres">
const categoria = document.body.dataset.categoria;

//seleccionamos el contenedor principal
const contenedor = document.getElementById('zonas-container');
//funcion principal
function mostrarZonas () {
    //Si la categoria no existe 
    if(!categoria ||!zonasPorCategoria[categoria] ) {
        contenedor.innerHTML= `<p style="color:red;">No se encontraron zonas para esta categoría.</p>`;
        return;
    }
//Creamos contenedor visual con grid moderno
const grid = document.createElement('div');
grid.style.display = 'grid';
grid.style.gridTemplateColumns = 'repeat(auto-fit, minmax(250px, 1fr))';
grid.style.gap = '20px';
grid.style.padding = '20px';
grid.style.maxWidth = '900px';
grid.style.margin = '0 auto';

//Recorremos zonas y creamos tarjetas
zonasPorCategoria[categoria].forEach(zona =>{
    const card = document.createElement('div');
    card.classList.add('zona-card');
    card.innerHTML = `
      <h3>${zona}</h3>
      <p>Haz clic para ver propiedades en esta zona.</p>
    `;
    card.onclick = () => {
        //EN ESTE PUNTO MAS TARDE YA PUEDE CONECTARSE A SUPABASE
        //PARA MOSTRAR PROPIEDADES DE ESA ZONA
        alert(`Cargar propiedades de ${zona} (${categoria})`);
    };
    grid.appendChild(card);
});
contenedor.appendChild(grid);
}
mostrarZonas();