// [Cadence Suggestion] Missing React import statement causes ReferenceError in non-automatic JSX runtime environments.
// Why: The code uses JSX but does not import React. While modern setups (Vite/Webpack 5+) may use the automatic runtime, explicitly importing React ensures compatibility across all environments and configurations, preventing 'React is not defined' errors.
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