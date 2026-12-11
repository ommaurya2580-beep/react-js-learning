// [Cadence Suggestion] Missing export default statement or JSDoc component documentation
// Why: While export default App is present, the component lacks standard JSDoc documentation detailing its purpose, props (if any), and usage context, which violates strict codebase readability and maintainability guidelines.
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
