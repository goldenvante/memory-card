
import { useState, useEffect } from "react";
import useCharacters from "./hooks/useCharacters";
import CardGrid from "./components/CardGrid";
import "./App.css";

function shuffleArray(array) {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

function App() {
  const { characters, loading, error } = useCharacters();

  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(() => {
    return Number(localStorage.getItem("bestScore")) || 0;
  });
  const [selectedCharacters, setSelectedCharacters] = useState([]);
  const [shuffledCharacters, setShuffledCharacters] = useState([]);

  useEffect(() => {
    localStorage.setItem("bestScore", bestScore);
  }, [bestScore]);

  if (loading) return <h1 className="status">Loading characters...</h1>;
  if (error) return <h1 className="status">Error: {error}</h1>;

  const cards = shuffledCharacters.length > 0
    ? shuffledCharacters
    : characters;

  function handleCardClick(character) {
    if (selectedCharacters.includes(character.id)) {
      setScore(0);
      setSelectedCharacters([]);
      setShuffledCharacters(shuffleArray(characters));
      return;
    }

    const newScore = score + 1;

    setScore(newScore);
    setSelectedCharacters([...selectedCharacters, character.id]);
    setShuffledCharacters(shuffleArray(cards));

    if (newScore > bestScore) {
      setBestScore(newScore);
    }
  }

  return (
    <main className="game-container">
      <header className="game-header">
        <p className="eyebrow">THE ONE WITH</p>
        <h1>THE MEMORY GAME</h1>
        <p className="subtitle">
          Could you BE any better at remembering?
        </p>
      </header>

      <section className="scoreboard">
        <div className="score-box">
          <span>Current Score</span>
          <strong>{score}</strong>
        </div>

        <div className="score-box">
          <span>Best Score</span>
          <strong>{bestScore}</strong>
        </div>
      </section>

      <p className="instructions">
        Pick a character, but don't pick the same one twice!
      </p>

      <CardGrid
        characters={cards}
        onCardClick={handleCardClick}
      />

      <footer>
        I'll be there for you ❤️
      </footer>
    </main>
  );
}

export default App;
