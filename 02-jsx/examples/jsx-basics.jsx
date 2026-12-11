// [Cadence Suggestion] Fix inaccurate rendered count for completed topics
// Why: The component defines completedTopics as 1, but renders {completedTopics + 1} which displays 2 instead of the actual value of completedTopics.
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
