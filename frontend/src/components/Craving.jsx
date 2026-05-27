import React, { useState } from "react";
import { postJsonWithFallback } from "../config";
import { styles } from "../styles";

export default function Craving({ globalInput }) {
  const [input, setInput] = useState(globalInput || "spicy comforting savory");
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    setError("");
    setLoading(true);
    try {
      const data = await postJsonWithFallback("/craving", { craving: input });
      setResults(data.results || []);
      setInput("");
    } catch (err) {
      setError(err.message || "Unable to fetch craving matches.");
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <h1>Craving Explorer (ML)</h1>
      <input
        style={styles.input}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Describe your craving..."
      />
      <button style={styles.button} onClick={handleSearch}>
        {loading ? "Matching..." : "Find Food"}
      </button>
      {error ? <p style={styles.errorText}>{error}</p> : null}
      <div>
        {results.map((dish, i) => (
          <div key={i} style={styles.card}>
            <h3 style={styles.cardTitle}>{dish.name}</h3>
            <p style={styles.cardText}>{dish.description}</p>
            <p style={styles.metaText}>{(dish.tags || []).join(" • ")} | {dish.match_score}% match</p>
          </div>
        ))}
      </div>
    </div>
  );
}
