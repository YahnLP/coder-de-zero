const courses = ["pain", "lait", "riz"];

export default function App() {
  return (
    <ul>
      {courses.map((c) => <li key={c}>{c}</li>)}
    </ul>
  );
}
