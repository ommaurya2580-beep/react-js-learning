// [Cadence Suggestion] Added missing JSDoc documentation to the default-exported App component to satisfy strict maintenance standards and improve IDE tooling support.
// Why: The `App` component lacks JSDoc comments describing its purpose and return type. For a strict senior code maintenance standard, explicit documentation for entry-point components is required to ensure clarity and consistency across the codebase.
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