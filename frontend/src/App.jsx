import { useState } from 'react';
import './App.css';

function App() {
  const [name, setName] = useState('');
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const searchPokemon = async () => {
    if (!name) return;
    setLoading(true);
    setError('');
    setPokemon(null);

    try {
      const response = await fetch(`http://localhost:8080/api/pokemon/${name.toLowerCase()}`);
      
      if (response.status === 404) {
        throw new Error("Pokémon not found! Check spelling.");
      }
      
      const data = await response.json();
      setPokemon(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pokedex-container">
      <h1>Pokédex Search</h1>
      
      <div className="search-box">
        <input 
          type="text" 
          placeholder="Enter name (e.g. mew)" 
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && searchPokemon()}
        />
        <button onClick={searchPokemon}>Search 🔍</button>
      </div>

      {loading && <div className="loader">Searching...</div>}
      {error && <p className="error">{error}</p>}

      {pokemon && (
        <div className="card">
          <h2>{pokemon.name.toUpperCase()}</h2>
          <img 
            src={pokemon.sprites.other['official-artwork'].front_default || pokemon.sprites.front_default} 
            alt={pokemon.name} 
          />
          
          <div className="info-row">
            <div className="types">
              {pokemon.types.map((t) => (
                <span key={t.type.name} className={`type-badge ${t.type.name}`}>
                  {t.type.name}
                </span>
              ))}
            </div>
          </div>

          <div className="measurements">
             <p><strong>Height:</strong> {pokemon.height / 10} m</p>
             <p><strong>Weight:</strong> {pokemon.weight / 10} kg</p>
          </div>

          {/* NEW SECTION: ABILITIES */}
          <div className="abilities">
             <strong>Abilities: </strong>
             {pokemon.abilities.map((a) => a.ability.name).join(', ')}
          </div>

          {/* NEW SECTION: STATS WITH BARS */}
          <div className="stats-container">
            <h3>Base Stats</h3>
            {pokemon.stats.map((s) => (
              <div key={s.stat.name} className="stat-row">
                <span className="stat-name">{s.stat.name.replace('-', ' ')}</span>
                <div className="progress-bar-bg">
                  <div 
                    className="progress-bar-fill" 
                    style={{width: `${Math.min(s.base_stat, 150) / 1.5}%`}}
                  ></div>
                </div>
                <span className="stat-val">{s.base_stat}</span>
              </div>
            ))}
          </div>

        </div>
      )}
    </div>
  );
}

export default App;