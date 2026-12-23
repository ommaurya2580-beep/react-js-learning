// [Cadence Suggestion] The component fails to implement the stated 'Day 2' learning objective (interactivity/reactivity) by using hardcoded constants instead of React state, despite an in-code TODO explicitly requesting `useState` to demonstrate reactivity.
// Why: The file header and comments indicate this is a 'Day 2' lesson on JSX basics focused on reactivity. However, the implementation uses static constants (`const learnerName = "Om"`, etc.) rather than `useState`. This creates a pedagogical inconsistency where the code does not fulfill the documented intent of demonstrating dynamic UI updates, which is a core feature required for Day 2 level understanding.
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