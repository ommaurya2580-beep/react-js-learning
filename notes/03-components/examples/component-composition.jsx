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
