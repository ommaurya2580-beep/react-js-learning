// [Cadence Suggestion] Missing React component export or filename mismatch in standard instructions
// Why: The file header comment mentions saving the file as 'src/App.jsx', but the default export function is named 'App' without being assigned properly to the default export declaration style, or the file name implies 'first-component.jsx' while exporting 'App' as default, which can cause confusion with default export naming conventions in beginner tutorials.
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