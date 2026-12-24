// [Cadence Suggestion] missing explicit React import for legacy JSX compatibility
// Why: The file uses JSX but does not import React. While Vite with the automatic runtime works, adding an explicit import ensures compatibility with classic JSX runtimes or strict environments that require it.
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