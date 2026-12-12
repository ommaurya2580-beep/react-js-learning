// [Cadence Suggestion] Add JSDoc documentation to the App component to improve maintainability and readability.
// Why: The component lacks standard JSDoc documentation detailing its purpose, which is a best practice in React projects for maintaining code clarity and aiding developers in understanding the component's intent.
// Day 1: Your first React component
// Save as src/App.jsx in a Vite React project.

function App() {
  const learnerName = "React Learner";

  return (
    <main>
      <h1>Hello, {learnerName}!</h1>
      <p>My React learning journey starts today.</p>
    </main>
  );
}

export default App;
