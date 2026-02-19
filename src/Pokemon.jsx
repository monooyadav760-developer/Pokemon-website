import React, { useEffect, useState } from "react";
import "./index.css";
export default function Pokemon() {
  const [pokemon, setPokemon] = React.useState([]);
  const [lodingData,setLodingData]=useState(true)
  const [error,setError]=useState(null)
  const [searchTerm,setSearchTerm]=useState("")
  const Api = "https://pokeapi.co/api/v2/pokemon?limit=151";
  const fetchData = async () => {
    try {
      const response = await fetch(Api);
      const data = await response.json();
      console.log(data);
      const pokemonData = data.results.map(async (element) => {
        const detailsPokemonData = await fetch(element.url).then((res) =>
          res.json()
        );
        return detailsPokemonData;
      });
      const detailRes = await Promise.all(pokemonData);
      setPokemon(detailRes);
      setLodingData(false)
    } catch (error) {
      console.log("Error fetching data:", error);
      setLodingData(false)  
      setError(error)
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if(lodingData){
    return <h2>Lodiing........</h2>
  }
  if(error){
    return <>
    <h2>Something went wrong</h2>
    <p>{error.message}</p>
    </>
    }
    const handleSearchPokemon=(e)=>{
        setSearchTerm(e.target.value)   
        if(e.target.value===""){
            fetchData()
        }   
        else{
            const filteredPokemon=pokemon.filter((curPokemon)=>curPokemon.name.toLowerCase().includes(e.target.value.toLowerCase()))
            setPokemon(filteredPokemon)
        }
    }


  return (
    <div>
      <section className="container">
        <header>
          <h1>Lest catch pokemon</h1>
        </header>
        <div className="pokemon-search">
            <input type="text" placeholder="Search pokemon" onChange={handleSearchPokemon} value={searchTerm}/>
            <button>Search</button>
        </div>
        <div>
          <ul className="cards">
            {pokemon.map((curPokemon) => {
              return (
                <li key={curPokemon.id} className="pokemon-card">
                  <figure>
                    <img
                      className="pokemon-image"
                      src={curPokemon.sprites.other.dream_world.front_default}
                      alt={curPokemon.name}
                    />
                  
                  </figure>
                  <h1 className="pokemon-name">{curPokemon.name}</h1>
                 <div className="pokemon-info pokemon-highlight">
                    <p>
                    {
                        curPokemon.types.map((curType)=> curType.type.name).join(", ")
                    }
                 </p>
                 </div>
                 <div className="grid-three-cols">
                <p className="pokemon-info">
                    <span>Height:</span> {curPokemon.height}
                </p>
                <p className="pokemon-info">
                    <span>Weight:</span> {curPokemon.weight}
                </p>
                <p className="pokemon-info">
                    <span>speed:</span> {curPokemon.base_experience}
                </p>
                 </div>
                <div className="grid-three-cols">
                <p className="pokemon-info">
                    <span>Attack:</span> {curPokemon.stats[1].base_stat}
                </p>
                <p className="pokemon-info">
                    <span>Defence:</span> {curPokemon.stats[2].base_stat}
                </p>
                <p className="pokemon-info">
                    <span>Hp:</span> {curPokemon.stats[0].base_stat}
                </p>


                </div>
                 
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </div>
  );
}
