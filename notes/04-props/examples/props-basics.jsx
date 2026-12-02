// Day 4: Passing props to reusable components
// Copy this example into src/App.jsx in a Vite React project.

function StudentCard({ name, course = "React JS", completedTopics = 0 }) {
  return (
    <article>
      <h2>{name}</h2>
      <p>Course: {course}</p>
      <p>Topics completed: {completedTopics}</p>
    </article>
  );
}

function Panel({ children }) {
  return (
    <section>
      <h2>Learning reminder</h2>
      {children}
    </section>
  );
}

function App() {
  return (
    <main>
      <h1>Props Practice</h1>

      <StudentCard
        name="Om"
        course="React JS"
        completedTopics={3}
      />

      <StudentCard name="Aarav" completedTopics={1} />

      <Panel>
        <p>Pass different data to reuse the same component.</p>
      </Panel>
    </main>
  );
}

export default App;
