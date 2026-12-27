import { useState } from "react";

function Compteur({ valeur, onPlus }: { valeur: number; onPlus: () => void }) {
  return <button onClick={onPlus}>Voter ({valeur})</button>;
}

export default function App() {
  const [votes, setVotes] = useState(0);
  // Deux boutons Voter doivent partager le même total, affiché dessous.
  return (
    <div>
      <Compteur valeur={0} onPlus={() => {}} />
      <p>Aucun vote</p>
    </div>
  );
}
