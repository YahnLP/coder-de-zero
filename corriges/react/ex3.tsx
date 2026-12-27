import { useState } from "react";

export default function App() {
  const [total, setTotal] = useState(0);
  return (
    <div>
      <p>Total : {total}</p>
      <button onClick={() => setTotal(total + 1)}>Ajouter</button>
      <button onClick={() => setTotal(0)}>Remettre à zéro</button>
    </div>
  );
}
