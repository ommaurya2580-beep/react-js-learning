// [Cadence Suggestion] Missing React import for classic JSX runtime compatibility
// Why: The file uses JSX but does not import React. While this works with the automatic runtime, it is incompatible with the classic JSX runtime or strict configurations that require an explicit React import in scope for JSX compilation.
// Day 1: Your first React component
// Save as src/App.jsx in a Vite React project.

/**
 * Main application entry-point component.
 * @returns {JSX.Element} The rendered React learner welcome screen.
 */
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