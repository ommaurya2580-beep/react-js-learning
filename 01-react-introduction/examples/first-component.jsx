// [Cadence Suggestion] Missing import of React component (implicit dependency on global or automatic runtime not guaranteed in strict environments).
// Why: The JSX code assumes a modern automatic runtime, but fails in environments using the classic JSX transform (React 17 and older setups) without importing React.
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