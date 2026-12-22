// [Cadence Suggestion] The component uses hardcoded constant values instead of React state, preventing user interaction and updating the UI.
// Why: In a React demo meant to showcase JSX basics and interactivity, declaring `learnerName`, `completedTopics`, and `nextGoal` as simple constants prevents them from being updated. Standard practice for such demos, especially when variables like `completedTopics` imply a changing state, is to use the `useState` hook. This allows the component to be interactive (e.g., incrementing a counter or changing a name) rather than static, which limits the educational value of the example.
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