import React, { useState } from "react";
import Craving from "./components/Craving";
import Home from "./components/Home";
import Sidebar from "./components/Sidebar";
import Substitute from "./components/Substitute";
import { styles } from "./styles";

export default function App() {
  const [page, setPage] = useState("home");
  const [globalInput, setGlobalInput] = useState("");

  let content = <Home setPage={setPage} setGlobalInput={setGlobalInput} />;
  if (page === "substitute") content = <Substitute />;
  if (page === "craving") content = <Craving globalInput={globalInput} />;

  return (
    <div style={styles.container}>
      <Sidebar setPage={setPage} />
      <div style={styles.main}>{content}</div>
    </div>
  );
}
