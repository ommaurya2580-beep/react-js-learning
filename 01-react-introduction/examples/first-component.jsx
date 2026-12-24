// [Cadence Suggestion] Missing explicit React import for legacy JSX runtime compatibility
// Why: The component uses JSX syntax but lacks 'import React from "react"'. While modern Vite/React projects use the automatic JSX runtime, relying on this environment-specific behavior creates a runtime error risk in legacy/classic setups or strict mode environments where the classic runtime is active or configured. Adding the explicit import ensures compatibility across all standard React execution contexts.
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