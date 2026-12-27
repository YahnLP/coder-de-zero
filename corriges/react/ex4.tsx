import { useState } from "react";

export default function App() {
  const [taches, setTaches] = useState<string[]>([]);
  const [texte, setTexte] = useState("");

  function ajouter() {
    if (texte === "") return;
    setTaches([...taches, texte]);
    setTexte("");
  }

  return (
    <div>
      <input value={texte} onChange={(e) => setTexte(e.target.value)} />
      <button onClick={ajouter}>Ajouter</button>
      <ul>
        {taches.map((t, i) => <li key={i}>{t}</li>)}
      </ul>
    </div>
  );
}
