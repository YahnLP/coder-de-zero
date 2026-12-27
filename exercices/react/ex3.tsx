import { useState } from "react";

export default function App() {
  let total = 0;
  return (
    <div>
      <p>Total : {total}</p>
      <button onClick={() => { total = total + 1; }}>Ajouter</button>
      <button>Remettre à zéro</button>
    </div>
  );
}
