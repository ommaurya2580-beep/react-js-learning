// [Cadence Suggestion] Missing documentation and incomplete feature display logic
// Why: The component defines `completedTopics` but does not provide a mechanism to update it, and lacks JSDoc comments explaining the component's purpose and expected usage. Additionally, there is no input mechanism for `learnerName`, making it hardcoded and less useful for a demo.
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