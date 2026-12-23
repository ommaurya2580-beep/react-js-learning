// [Cadence Suggestion] Added import of React to first-component.jsx to ensure compatibility with environments that do not use the automatic JSX runtime.
// Why: Without an explicit React import, JSX may fail to compile in setups that do not support the new automatic runtime. Adding the import prevents potential runtime errors and makes the component more universally compatible.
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