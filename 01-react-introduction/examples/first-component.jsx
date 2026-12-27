// [Cadence Suggestion] Missing React import required for classic JSX runtime compatibility.
// Why: The file utilizes JSX syntax without importing React. While the automatic React runtime (introduced in React 17) handles this implicitly, many environments, legacy configurations, or strict static analysis tools still require `React` to be in scope (e.g., `<React.Fragment>` or older transpilers). This can cause 'React is not defined' errors in mixed-version setups or if the project relies on the classic runtime.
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