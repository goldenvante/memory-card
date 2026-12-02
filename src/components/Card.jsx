
function Card({ character, onClick }) {
  return (
    <div className="card" onClick={onClick}>
      <img
        src={character.image}
        alt={character.name}
      />
      <h2>{character.name}</h2>
    </div>
  );
}

export default Card;
