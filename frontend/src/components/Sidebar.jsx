import React from "react";
import { styles } from "../styles";

export default function Sidebar({ setPage }) {
  return (
    <div style={styles.sidebar}>
      <h2 style={styles.logo}>FlavorMind</h2>
      <button style={styles.navButton} onClick={() => setPage("home")}>🏠 Home</button>
      <button style={styles.navButton} onClick={() => setPage("substitute")}>🔁 Substitute</button>
      <button style={styles.navButton} onClick={() => setPage("craving")}>🔥 Cravings</button>
      <p style={styles.sidebarHint}>Uses your local dataset + ML API</p>
    </div>
  );
}
