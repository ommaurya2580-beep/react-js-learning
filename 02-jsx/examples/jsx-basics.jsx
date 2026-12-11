// [Cadence Suggestion] No static bugs found in 02-jsx/examples/jsx-basics.jsx
// Why: Static AST rule scan found no safe code defect to modify; configure GROQ_API_KEY or GEMINI_API_KEY for AI semantic fixes.
// Day 2: JSX basics
// Copy this component into src/App.jsx in a Vite React project.

function App() {
  const learnerName = "Om";
  const completedTopics = 1;
  const nextGoal = "Practice JSX expressions";

  return (
    <main className="learning-card">
      <h1>Hello, {learnerName}!</h1>
      <p>Topics completed: {completedTopics + 1}</p>

      <label htmlFor="next-goal">My next goal</label>
      <input
        id="next-goal"
        type="text"
        value={nextGoal}
        readOnly
      />
    </main>
  );
}

export default App;
