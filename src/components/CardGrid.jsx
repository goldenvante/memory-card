
import Card from "./Card";

function CardGrid({ characters, onCardClick }) {
  return (
    <div className="card-grid">
      {characters.map((character) => (
        <Card
          key={character.id}
          character={character}
          onClick={() => onCardClick(character)}
        />
      ))}
    </div>
  );
}

export default CardGrid;
