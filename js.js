let mainUrl = 'https://pokeapi.co/api/v2/pokemon?limit=10&offset=0'

const nav = document.getElementById("nav")
const prevBtnElement = document.getElementById("prev")
const nextBtnElement = document.getElementById("next")
const resultElement = document.getElementById("result")
const limitElement = document.getElementById("limit")

let state;

PokemonIsRequest(mainUrl)

function PokemonIsRequest(url) {
    fetch(url)
        .then(async (responce) => {
            let data = await responce.json()
            state = data
            drawList()
            setButtonStatus()
        })
        .catch((error) => {
            console.log(error)
        })
}

function drawList() {
    resultElement.innerHTML = "."
    let pokemonsElement = document.createElement('ul')
    pokemonsElement.classList.add('pokemonList')
    state.results.forEach((pokemon) => {
        pokemonsElement.innerHTML += `
            <li onclick="pokemonRequest('${pokemon.url}')">${pokemon.name}</li>
        `
    })
    resultElement.appendChild(pokemonsElement)
    showButton()
}

document.getElementById('limit').addEventListener('change',
    (event) => {
        let url = `https://pokeapi.co/api/v2/pokemon?limit=${event.target.value}&offset=0`
        PokemonIsRequest(url)
    })

function pokemonRequest(url) {
    fetch(url)
        .then(async (responce) => {
            let data = await responce.json();
            if (responce.status > 300) {
                resultElement.innerHTML = `<button class="btn" onclick="drawList()">Go 
                    Back</button>
                    <div class="pokemon">There is no such pokemon</div>
                `
            }
            else {
                drawPokemon(data)
            }
        })
        .catch((error) => {
            console.log(error)
            resultElement.innerHTML = `<button class="btn" onclick="drawList()">Go 
                Back</button>
                <div class="pokemon">Try again!</div>
        `
        });
}

function drawPokemon(pokemon) {
    hiddenButton()
    resultElement.innerHTML = ""
    let pokemonElement = document.createElement("div")
    pokemonElement.classList.add("pokemon")
    pokemonElement.innerHTML = `
        <button class="btn" onclick="drawList()">Go 
        Back</button>
        <p>id: ${pokemon.id}</p>
        <h1>${pokemon.name}</h1>
        <img src="${pokemon.sprites.front_default}">
    `

    let typeList = document.createElement('ul')
    populateList(pokemon.types, typeList)
    pokemonElement.appendChild(typeList)
    resultElement.appendChild(pokemonElement)
}

function populateList(types, ul) {
    types.forEach((type) => {
        let typeItem = document.createElement('li')
        typeItem.innerText = type.type.name
        ul.appendChild(typeItem)
    })
}

function prev() {
    PokemonIsRequest(state.previous);
}

function next() {
    PokemonIsRequest(state.next);
}

function setButtonStatus() {
    if (state.previous) {
        prevBtnElement.disabled = false
    }
    else {
        prevBtnElement.disabled = true
    }
    if (state.next) {
        nextBtnElement.disabled = false
    }
    else {
        nextBtnElement.disabled = true
    }
};

function hiddenButton() {
    nav.style = "display: none;"
    limitElement.style = "display: none;"
}

function showButton() {
    nav.style = "display: flex;"
    limitElement.style = "display: block;"
}
