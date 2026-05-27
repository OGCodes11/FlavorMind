import React, { useState } from "react";
import { styles } from "../styles";

export default function Home({ setPage, setGlobalInput }) {
  const [input, setInput] = useState("");

  const handleSearch = () => {
    setGlobalInput(input);
    setInput("");
    setPage("craving");
  };

  return (
    <div style={styles.page}>
      <h1>Welcome to FlavorMind</h1>
      <p>What are you craving?</p>
      <input
        style={styles.input}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="spicy, comforting, cheesy..."
      />
      <button style={styles.button} onClick={handleSearch}>
        Find Food
      </button>
      <div>
        <h3>Examples:</h3>
        <p onClick={() => setInput("spicy and comforting")} style={styles.exampleText}>spicy and comforting</p>
        <p onClick={() => setInput("crispy and savory")} style={styles.exampleText}>crispy and savory</p>
      </div>
    </div>
  );
}
