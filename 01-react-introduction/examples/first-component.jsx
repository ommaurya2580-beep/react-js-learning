// [Cadence Suggestion] Missing type and description JSDoc documentation for the exported App component.
// Why: The code comment indicates an intention to add JSDoc, but it is absent. Strict maintenance standards require that default-exported components include JSDoc with descriptions and return types (`@returns {JSX.Element}`) to ensure IDE support and clarity.
// Day 1: Your first React component
// Save as src/App.jsx in a Vite React project.

function App() {
  const learnerName = "React Learner";

  return (
    <main>
      <h1>Hello, {learnerName}!</h1>
      <p>My React learning journey starts today.</p>
    </main>
  );
}

export default App;
