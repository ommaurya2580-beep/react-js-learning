// [Cadence Suggestion] Replace hardcoded constants with React state to fulfill the 'Day 2' reactivity learning objective and provide interactive demo.
// Why: The code comments explicitly state the goal is to learn reactivity (Day 2), and a TODO existed for implementation. As written, the component is static and does not demonstrate state changes. Refactoring to use `useState` and adding minimal interactive controls (like an increment button) correctly implements the intended pedagogy and fixes the missing interactivity.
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