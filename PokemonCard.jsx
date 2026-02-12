import { useState } from "react";

function PokemonCard({id, name, type, image, fav}) {

    const compt = 0
    const favorite = []
    const [isFavorite, setIsFavorite] = useState(false);

    function toggleFavorite() {
       setIsFavorite(!isFavorite);
    }

    return (
        <div>
            <div className="card">
                <img className="img" src={image}></img>
                <h2 className="name">{name} <button className="button" onClick={toggleFavorite}>
                {isFavorite ? "★" : "☆"}
                </button></h2>
                <p className={type}>{type}</p>
            </div>
        </div>
    );
}

export default PokemonCard;
