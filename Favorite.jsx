function Favorite({ favorite = [] }) {

  if (favorite.length === 0) {
    return <h2>Aucun favori</h2>;
  }
  else {
    return <h2>Mes favoris</h2>
  }
  
}

export default Favorite;
