// [Cadence Suggestion] Add missing JSDoc documentation to the App component
// Why: The component `App` lacks JSDoc comments describing its purpose, props (though none exist, it documents the absence), and return value structure. This reduces maintainability and onboarding clarity for new contributors who cannot quickly understand the component's intent or data flow without reading the entire implementation.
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