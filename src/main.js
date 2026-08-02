 const formIglesia = document.getElementById('formIglesia');
const listaRegistrados = document.getElementById('listaRegistrados');

// Arreglo para guardar las personas registradas
const miembrosInscritos = [];

if (formIglesia) {
  formIglesia.addEventListener('submit', function (event) {
    event.preventDefault();

    // Capturar datos del formulario
    const nombreVal = document.getElementById('nombre').value;
    const apellidoVal = document.getElementById('apellido').value;
    const ministerioVal = document.getElementById('ministerio').value;

    const radioBautizado = document.querySelector('input[name="bautizado"]:checked');
    const bautizadoVal = radioBautizado ? radioBautizado.value : '';

    const checkboxesDias = document.querySelectorAll('input[name="dias"]:checked');
    const diasVal = Array.from(checkboxesDias).map(checkbox => checkbox.value);

    const peticionVal = document.getElementById('peticion').value;

    // Crear el objeto del nuevo miembro
    const nuevoMiembro = {
      nombre: nombreVal,
      apellido: apellidoVal,
      ministerio: ministerioVal,
      bautizado: bautizadoVal,
      diasAsistencia: diasVal,
      peticionOracion: peticionVal
    };

    // Guardar en el arreglo y mostrar en consola
    miembrosInscritos.push(nuevoMiembro);
    console.log('--- Objeto capturado con éxito ---');
    console.log(nuevoMiembro);

    // Actualizar la lista en la pantalla
    renderizarLista();

    // Limpiar el formulario
    formIglesia.reset();
  });
}

// Función para mostrar las personas en la pantalla
function renderizarLista() {
  listaRegistrados.innerHTML = '';

  miembrosInscritos.forEach((miembro) => {
    const li = document.createElement('li');
    li.className = 'tarjeta-miembro';
    
    const diasTexto = miembro.diasAsistencia.length > 0 
      ? miembro.diasAsistencia.join(', ') 
      : 'Ninguno';

    li.innerHTML = `
      <strong>${miembro.nombre} ${miembro.apellido}</strong> - <em>${miembro.ministerio}</em>
      <p><strong>Bautizado:</strong> ${miembro.bautizado} | <strong>Días:</strong> ${diasTexto}</p>
    `;
    
    listaRegistrados.appendChild(li);
  });
}