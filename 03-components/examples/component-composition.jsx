// [Cadence Suggestion] No static bugs found in 03-components/examples/component-composition.jsx
// Why: Static AST rule scan found no safe code defect to modify; configure GROQ_API_KEY or GEMINI_API_KEY for AI semantic fixes.
// Day 3: Component composition
// Copy this example into src/App.jsx in a Vite React project.

function Header() {
  return (
    <header>
      <h1>React JS Learning</h1>
      <p>Small steps, consistent progress.</p>
    </header>
  );
}

function TopicCard() {
  return (
    <section>
      <h2>Day 3: Components</h2>
      <p>
        A component is a reusable part of the user interface.
      </p>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <small>Keep practicing React every day.</small>
    </footer>
  );
}

function App() {
  return (
    <main>
      <Header />
      <TopicCard />
      <Footer />
    </main>
  );
}

export default App;
