// [Cadence Suggestion] Missing export statement for App component or default export handling
// Why: The file contains `export default App;`, but if this is consumed as a module without proper bundler configuration or if imported elsewhere expecting named exports, it can cause module resolution failures. Additionally, the component lacks standard PropTypes or TypeScript definitions for robust maintenance.
// Day 2: JSX basics
// Copy this component into src/App.jsx in a Vite React project.

function App() {
  const learnerName = "Om";
  const completedTopics = 1;
  const nextGoal = "Practice JSX expressions";

  return (
    <main className="learning-card">
      <h1>Hello, {learnerName}!</h1>
      <p>Topics completed: {completedTopics}</p>

      <div className="goal-section">
        <span className="goal-label">My next goal:</span>
        <p className="goal-value">{nextGoal}</p>
      </div>
    </main>
  );
}

export default App;