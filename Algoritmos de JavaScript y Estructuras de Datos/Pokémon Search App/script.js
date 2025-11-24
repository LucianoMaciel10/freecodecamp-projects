const input = document.getElementById('search-input')
const button = document.getElementById('search-button')
const stats = document.querySelectorAll('tr > :nth-child(2)[id]')
const img = document.getElementById('sprite')

async function handleSearch(event) {
  event.preventDefault()
  
  if (!input.value) {
  alert('Please enter a pokemon or ID')
    return
  }

  const res = await fetch(`https://pokeapi-proxy.freecodecamp.rocks/api/pokemon/${input.value.toLowerCase()}`)

  if (!res.ok) {
    alert("Pokémon not found")
    return
  }

  const data = await res.json()

  const safeData = {
    'pokemon-name': data.name,
    'pokemon-id': data.id,
    attack: data.stats[1].base_stat,
    defense: data.stats[2].base_stat,
    weight: data.weight,
    height: data.height,
    types: data.types.map(elem => elem.type.name.toUpperCase()),
    hp: data.stats[0].base_stat,
    speed: data.stats[5].base_stat,
    'special-attack': data.stats[3].base_stat,
    'special-defense': data.stats[4].base_stat
  }

  img.src = data.sprites.front_default
  
  stats.forEach(elem => {
    const key = elem.id;
    if (key === 'types') {
      elem.textContent = '';
      safeData.types.forEach(type => {
        const typeDiv = document.createElement('div');
        typeDiv.textContent = type;
        elem.appendChild(typeDiv);
      });
    } else if (safeData[key] !== undefined) {
      elem.textContent = safeData[key];
    }
  });

  input.value = ''
}

button.addEventListener('click', handleSearch)

input.addEventListener('keydown', function(event) {
  if (event.key === 'Enter') {
    handleSearch()
  }
})