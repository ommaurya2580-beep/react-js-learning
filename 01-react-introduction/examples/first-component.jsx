// [Cadence Suggestion] Rename component from 'App' to 'FirstComponent' to match the file name 'first-component.jsx' per standard naming conventions.
// Why: In React and JavaScript modules, it is a best practice for the component name to match the file name to improve readability, maintainability, and debugging. The file is named 'first-component.jsx', but the component was defined and exported as 'App'.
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