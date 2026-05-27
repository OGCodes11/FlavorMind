import React, { useState } from "react";
import { postJsonWithFallback } from "../config";
import { styles } from "../styles";

export default function Substitute() {
  const [ingredient, setIngredient] = useState("buttermilk");
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    setError("");
    setLoading(true);
    try {
      const data = await postJsonWithFallback("/substitute", { ingredient });
      setResults(data.substitutes || []);
      setIngredient("");
    } catch (err) {
      setError(err.message || "Unable to fetch substitutes.");
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <h1>Ingredient Substitution</h1>
      <input
        style={styles.input}
        value={ingredient}
        onChange={(e) => setIngredient(e.target.value)}
        placeholder="Enter ingredient..."
      />
      <button style={styles.button} onClick={handleSearch}>
        {loading ? "Finding..." : "Find Substitutes"}
      </button>
      {error ? <p style={styles.errorText}>{error}</p> : null}
      <div>
        {results.map((item, i) => (
          <div key={i} style={styles.card}>{item}</div>
        ))}
      </div>
    </div>
  );
}
