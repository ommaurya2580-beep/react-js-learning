// [Cadence Suggestion] Component name 'App' does not match the file name 'first-component.jsx', contradicting standard naming conventions and the file's specific purpose.
// Why: In React and JavaScript modules, it is a best practice for the default export name to match the file name to improve readability and maintainability. The file is named 'first-component.jsx', but the component is defined and exported as 'App'. Additionally, the comment 'Save as src/App.jsx' is incorrect for this specific tutorial file. The component should be renamed to 'FirstComponent' to align with the file name.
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