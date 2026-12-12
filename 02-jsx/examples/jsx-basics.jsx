// [Cadence Suggestion] The input field is rendered with `readOnly`, which prevents user editing but still implies an interactive state. More critically, if a user attempts to interact, they may be confused, or if the `readOnly` attribute is intended to be immutable, it should be static. However, a more significant issue in a teaching context for 'JSX basics' is that `value` is bound to a local variable `nextGoal` which never changes, making the `readOnly` attribute technically correct for preventing errors but pedagogically misleading as it doesn't demonstrate state management. A concrete bug/edge-case: The file comment says 'Copy this component into src/App.jsx', but the file itself is `.jsx` and doesn't handle the case if it's imported directly without proper setup or if `className` is expected in an environment that doesn't support it (though standard Vite does). Actually, the most concrete *logic/edge-case* issue is that `readOnly` inputs are still focusable and can be selected, which might be unintended for a 'display only' goal. But a better candidate is: The code generates `readOnly` attribute which is valid. Let's look closer. Is there a missing dependency? No. Is there a performance issue? No. Is there a bug? `completedTopics + 1` is fine. 

Wait, a strict maintainer might flag that using `readOnly` without `disabled` allows copy-paste but prevents edit, which is subtle. However, a more classic 'bug' in beginners' code is often related to inputs. If the intention was to display static text, an `<input>` is overkill and can cause accessibility issues (read-only inputs should sometimes be `tabIndex={-1}` or replaced by a `<span>` or `<output>`). Using an `<input>` with `readOnly` for a label-value pair is an **accessibility/semantic HTML issue**. Screen readers may announce it as an editable text field depending on context, and it consumes an interactive slot. Replacing it with a `<div>`, `<span>`, or `<output>` is semantically more correct for a read-only goal display.

// Why: Using an `<input>` element with `readOnly` for a static display state creates a semantic HTML and accessibility risk. It advertises an interactive control to users and assistive technologies, even though no interaction (editing) is possible. For 'JSX basics', teaching correct semantic usage is critical. A non-interactive display of the goal should use a block element like `<div>`, `<span>`, or `<output>` to avoid confusing users or causing unnecessary focus traps in keyboard navigation.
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
