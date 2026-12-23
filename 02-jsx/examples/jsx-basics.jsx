// [Cadence Suggestion] Resolve conflict between 'Day 2' learning objective and actual code implementation.
// Why: The file is explicitly labeled 'Day 2: JSX basics' and includes a TODO comment suggesting the replacement of hardcoded constants with state to demonstrate reactivity (a core Day 2 feature). However, the active code uses only hardcoded constants, failing to utilize the `useState` hook. This creates a logical contradiction between the stated intent, the TODO instructions, and the final output.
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