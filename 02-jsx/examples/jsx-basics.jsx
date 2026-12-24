// [Cadence Suggestion] Missing JSDoc documentation for component props and return type, and missing explicit return type annotation for the component function, violating strict documentation and type-safety standards for reusable UI components.
// Why: The component lacks standard JSDoc annotations (@component, @returns) and does not explicitly document its absence of props (or lack of props interface). In a strict maintenance environment, all exported components must have documented interfaces to ensure clarity for consumers and to satisfy linting rules such as `jsdoc/require-jsdoc` and `react/prop-types` (or explicit PropTypes/TSDoc). The absence of documentation is a concrete maintenance risk.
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