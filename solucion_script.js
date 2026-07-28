// -------------------------------------------------------
// SOLUCIÓN (para el profesor)
// -------------------------------------------------------

const input = document.getElementById('nombreInput');
const boton = document.getElementById('buscarBtn');
const resultado = document.getElementById('resultado');

boton.addEventListener('click', buscarPokemon);

function buscarPokemon() {
  const nombre = input.value.trim().toLowerCase();

  if (nombre === '') {
    resultado.innerHTML = '<p class="mensaje">Escribe un nombre primero</p>';
    return;
  }

  resultado.innerHTML = '<p class="mensaje">Buscando...</p>';

  const url = `https://pokeapi.co/api/v2/pokemon/${nombre}`;

  fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error('Pokémon no encontrado');
      }
      return response.json();
    })
    .then(data => mostrarPokemon(data))
    .catch(() => mostrarError());
}

function mostrarPokemon(data) {
  const nombrePokemon = data.name;
  const imagen = data.sprites.front_default;
  const tipos = data.types.map(t => t.type.name);

  const tiposHTML = tipos.map(tipo => `<span class="tipo">${tipo}</span>`).join('');

  resultado.innerHTML = `
    <img src="${imagen}" alt="${nombrePokemon}">
    <h2>${nombrePokemon}</h2>
    <div>${tiposHTML}</div>
  `;
}

function mostrarError() {
  resultado.innerHTML = '<p class="mensaje error">No se ha encontrado ese Pokémon 😕</p>';
}
