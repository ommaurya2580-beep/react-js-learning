// [Cadence Suggestion] Missing React import statement
// Why: In environments or bundler configurations that do not use the automatic JSX runtime, omitting 'import React from 'react';' will cause a 'React is not defined' ReferenceError when the JSX is compiled.
// Day 1: Your first React component
// Save as src/App.jsx in a Vite React project.

/**
 * Main application entry-point component.
 * @returns {JSX.Element} The rendered React learner welcome screen.
 */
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