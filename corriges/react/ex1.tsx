function Carte({ titre, pages }: { titre: string; pages: number }) {
  return <li>{titre} ({pages} pages)</li>;
}

export default function App() {
  return (
    <ul>
      <Carte titre="Dune" pages={600} />
      <Carte titre="Emma" pages={450} />
    </ul>
  );
}
