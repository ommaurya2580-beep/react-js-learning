// [Cadence Suggestion] No static bugs found in 01-react-introduction/examples/first-component.jsx
// Why: Static AST rule scan found no safe code defect to modify; configure GROQ_API_KEY or GEMINI_API_KEY for AI semantic fixes.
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