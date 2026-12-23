// [Cadence Suggestion] Missing explicit React import for JSX compatibility in legacy environments
// Why: The component uses JSX syntax without explicitly importing React. While modern bundlers with the automatic JSX runtime handle this implicitly, the explicit import is necessary for environments using the classic runtime or to ensure maximum compatibility, as noted in the existing comment.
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