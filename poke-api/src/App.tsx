import { useState, useEffect } from 'react'
import './App.css'

interface Pokemon {
  name: string;
  image: string;
  abilities: string[];
}

function App() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);

  useEffect(() => {
    const fetchPokemons = async () => {
      try {
        const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=151');
        const data = await response.json();
        
        const pokemonData = await Promise.all(
          data.results.map(async (pokemon: any) => {
            const details = await fetch(pokemon.url);
            const pokemonInfo = await details.json();
            
            return {
              name: pokemon.name,
              image: pokemonInfo.sprites.front_default,
              abilities: pokemonInfo.abilities.map((a: any) => a.ability.name)
            };
          })
        );
        
        setPokemons(pokemonData);
      } catch (error) {
        console.error('Error fetching Pokemon:', error);
      }
    };

    fetchPokemons();
  }, []);

  return (
    <>
      {pokemons.map((pokemon, index) => (
        <div className='pokemon-card' key={index}>
          <h2>{pokemon.name}</h2>
          <img src={pokemon.image} alt={pokemon.name} />
          <p>Abilities: {pokemon.abilities.join(', ')}</p>
        </div>
      ))}
    </>
  )
}

export default App