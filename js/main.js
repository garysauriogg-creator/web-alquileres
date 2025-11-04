/* Función para redirigir a otra página */
function goTo(page) {
  window.location.href = page;
}

/* Función para mostrar zonas según categoría */
function showZonas(event, categoria) {
  const dropdown = document.getElementById('zonas-dropdown');

  //obtenemos la posicion donde pasaste el mouse
  const menuItem = event.target;
  const rect = menuItem.getBoundingClientRect();

  //Aqui indicamos donde aparecera el dropdown
  dropdown.style.display = 'block';
  dropdown.style.top = (rect.bottom - -50) + "px"; //justo debajo del item
  dropdown.style.left = rect.left + "px"; //alineado horizontalmente
  dropdown.innerHTML = ''; // limpiar
  

  // Ejemplo de zonas (puedes ampliar)
  const zonas = {
    alquileres: ['Pampahasi', 'Miraflores', 'San Antonio'],
    anticretico: ['Pampahasi', 'Miraflores', 'Obrajes'],
    tiendas: ['Centro', 'Sopocachi', 'Achumani'],
    casas: ['Mallasa', 'Sopocachi', 'Miraflores']
  };

  zonas[categoria].forEach(zona => {
    const div = document.createElement('div');
    div.textContent = zona;
    div.style.padding = '6px 0';
    div.style.cursor = 'pointer';
    //Cuando se hace click en una zona redirige a la nueva pantalla zonas.html
    div.onclick = () => {
      window.location.href = `zonas.html?categoria=${categoria}`;
      dropdown.style.display = 'none';
    };
    dropdown.appendChild(div);
  });
}

/* Función para ocultar dropdown al hacer click fuera */
document.addEventListener('click', function(e){
  const dropdown = document.getElementById('zonas-dropdown');
  if(!e.target.classList.contains('menu-item')){
    dropdown.style.display = 'none';
  }
});

/* Botón empezar gratuito */
function startFree() {
  alert('Modo beta: Puedes ver anuncios gratuitamente con información parcial');
}

/* Botón configuración */
function openConfig() {
  alert('Aquí se abriría el menú de configuración: tema, idioma, notificaciones...');
}

/* Ocultar el menu cuando cuando el mouse sale del dropdown o del menu principal*/
const dropdown = document.getElementById('zonas-dropdown');

document.querySelectorAll('.menu-item').forEach(item => {
  item.addEventListener('mouseleave', () => {
    setTimeout(() => {
      if(!dropdown.matches(':hover')) {
        dropdown.style.display= 'none';
      }
    }, 50); //pequeño retraso antes de que se pierda el menu instanteamente
  });
});

dropdown.addEventListener('mouseleave', () => {
  dropdown.style.display = 'none';
});