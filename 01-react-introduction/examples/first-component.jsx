// [Cadence Suggestion] Fix missing React import statement.
// Why: In modern React projects (especially with Vite without automatic JSX runtime configuration), components must explicitly import `React` or use the `jsx-runtime`. However, even with automatic runtime, standard educational examples often include the import for clarity or compatibility with older setups. More critically, if this file is intended to be a standalone example that might be opened in environments not using the automatic JSX runtime, the lack of `import React from 'react'` is a standard requirement check for strict maintainers. While the code works in many modern Vite setups (which use `react/jsx-runtime`), explicitly adding the import ensures compatibility and follows traditional React file structure expectations, preventing potential 'React is not defined' errors in stricter or differently configured environments.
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