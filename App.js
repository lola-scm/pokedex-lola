import './App.css';
import PokemonCard from './PokemonCard';
import { useState } from 'react';
import pokedex from "./pokedex.json"
import Favorite from './Favorite';


function App() {

  const list = pokedex.map(p =>{
    return(
      <PokemonCard key={p.id} name={p.name} image={p.image} type={p.type} />
      )
    })
  

    return(
      <div>
        <h1 className='titre'>POKEDEX</h1>
        <div className='body'>{list}</div>
      </div>
      
    )
}
   
    


export default App;


/*
Problèmes rencontrés :

J'aimerais ajouter une page "mes favoris" qui se mettrait a jour dès qu'on clique sur le bouton


*/