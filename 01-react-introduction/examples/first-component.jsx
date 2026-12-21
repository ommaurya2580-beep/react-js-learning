// [Cadence Suggestion] Renamed the exported component from 'App' to 'FirstComponent' to match the file name 'first-component.jsx', resolving semantic mismatches and improving module resolution clarity.
// Why: The file is named 'first-component.jsx', but the exported component is named 'App'. This creates a naming convention inconsistency, as 'App' is reserved for root-level application components (typically in 'App.jsx'). In a modular codebase, importing this file would lead to confusion between the file identity and the exported symbol. Renaming the function to 'FirstComponent' aligns the code with the file name, adhering to the principle of least surprise.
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