// [Cadence Suggestion] Missing React import for classic JSX runtime compatibility.
// Why: The component uses JSX syntax but does not import React. While modern setups (like React 17+ with the automatic runtime) inject the import, older setups or specific Babel/Webpack configurations expect React to be in scope. This is a common source of 'React is not defined' errors in mixed environments.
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