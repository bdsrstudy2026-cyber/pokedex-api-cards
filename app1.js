const pokemonContainer = document.querySelector(".pokemon-container");
const spinner = document.querySelector("#spinner");
const btnPrevious = document.querySelector("#previous");
const btnNext = document.querySelector("#next");

// Variables de control para la paginación
let limit = 9;
let offset = 1; // ID inicial del primer pokémon del bloque

// Obtener un solo pokémon
async function fetchPokemon(id) {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}/`);
    const data = await res.json();
    return data;
}

// Obtener un bloque de pokémons basado en el offset actual
async function fetchPokemons(offset, limit) {
    spinner.style.display = "block";
    pokemonContainer.innerHTML = ""; // Limpiamos la pantalla anterior

    try {
        const promises = [];
        for (let i = offset; i < offset + limit; i++) {
            // Validamos que el ID no baje de 1
            if (i > 0) {
                promises.push(fetchPokemon(i));
            }
        }
        
        const pokemons = await Promise.all(promises);
        
        pokemons.forEach(pokemon => {
            createPokemon(pokemon);
        });
    } catch (error) {
        console.error("Error al cargar los pokemones:", error);
    } finally {
        spinner.style.display = "none";
    }
}

function createPokemon(pokemon) {
    const card = document.createElement('div');
    card.classList.add('pokemon-block');

    const spriteContainer = document.createElement('div');
    spriteContainer.classList.add('img-container');

    const sprite = document.createElement('img');
    sprite.src = pokemon.sprites.front_default;

    spriteContainer.appendChild(sprite);

    const number = document.createElement('p');
    number.textContent = `#${pokemon.id.toString().padStart(3, '0')}`;

    const name = document.createElement('p');
    name.classList.add('name');
    name.textContent = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);

    card.appendChild(spriteContainer);
    card.appendChild(number);
    card.appendChild(name);

    pokemonContainer.appendChild(card);
}

// Eventos para los botones de paginación
btnNext.addEventListener("click", (e) => {
    e.preventDefault();
    offset += limit;
    fetchPokemons(offset, limit);
});

btnPrevious.addEventListener("click", (e) => {
    e.preventDefault();
    if (offset > limit) {
        offset -= limit;
        fetchPokemons(offset, limit);
    }
});

// Carga inicial al abrir la página
fetchPokemons(offset, limit);