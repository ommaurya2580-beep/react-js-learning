// [Cadence Suggestion] Component uses hardcoded constants instead of state/prevent feedback, and lacks accessibility/semantics for the interactive goal section.
// Why: The code defines `learnerName`, `completedTopics`, and `nextGoal` as immutable constants. This prevents any UI updates or user interaction, contradicting the purpose of a 'JSX basics' demo which should illustrate dynamic rendering via props or state. Additionally, using a generic `div` for the goal section without semantic structure (e.g., `section` or proper styling hooks) and missing key props if lists were to be introduced (though currently a single item, the pattern is static) represents a missed opportunity for best-practice demonstration. However, the most critical 'bug' in the context of a React demo is the lack of reactivity using `useState` or props, making the component fundamentally static rather than component-based.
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