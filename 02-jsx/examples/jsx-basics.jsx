// [Cadence Suggestion] Replace hardcoded constants with React state to enable reactivity and correct JSX rendering of the newlines in the introductory comment.
// Why: Using primitive constants prevents the component from demonstrating dynamic rendering or user interaction, which is a core feature of React. Additionally, the multi-line comment block at the top contains newlines inside a single-line comment syntax (//), which is a syntax error in JavaScript and will prevent the file from parsing correctly.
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