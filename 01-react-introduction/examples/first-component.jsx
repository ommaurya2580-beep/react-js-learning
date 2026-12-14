// [Cadence Suggestion] Missing JSDoc for the default-exported App component.
// Why: The exported component lacks JSDoc documentation (description and @returns type), which is required by strict maintenance standards for IDE support and clarity.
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
