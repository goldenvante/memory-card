
import { useState, useEffect } from "react";
import { getCharacters } from "../services/api";

function useCharacters() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchCharacters() {
      try {
        const data = await getCharacters();
        console.log("Characters received:", data);
        setCharacters(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchCharacters();
  }, []);

  return { characters, loading, error };
}

export default useCharacters;
