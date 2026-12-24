// [Cadence Suggestion] Missing explicit React import for JSX compatibility in legacy/classic runtime environments.
// Why: The file uses JSX but does not import React. While the automatic JSX runtime (React 17+) handles this implicitly, the classic runtime or certain legacy environments require an explicit `import React from 'react'`. Omitting the import when the runtime is not explicitly set to automatic can cause runtime errors in strict or legacy setups.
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