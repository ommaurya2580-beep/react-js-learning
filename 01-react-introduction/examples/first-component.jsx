// [Cadence Suggestion] Missing explicit React import for legacy JSX runtime compatibility
// Why: The file uses JSX syntax but does not import React. While modern Vite configurations using the automatic runtime (react/jsx-runtime) work without this, relying on this behavior creates a compatibility risk for environments using the classic JSX runtime or strict TypeScript/Babel configurations that explicitly require the React import.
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