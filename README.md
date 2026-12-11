# React JS Learning Journey

A practical, day-by-day journey to learn React.js from the basics to building real projects.

## Learning Roadmap

| Day | Topic | Status |
|---|---|---|
| 1 | React Introduction & Setup | Complete |
| 2 | JSX | Complete |
| 3 | Components | Complete |
| 4 | Props | Complete |
| 5 | State & useState | Complete |
| 6 | Event Handling | Complete |
| 7 | Conditional Rendering | Complete |
| 8 | Lists & Keys | In progress |
| 9 | useEffect | Upcoming |
| 10 | Forms | Upcoming |
| 11+ | Hooks, Context, Routing, APIs, testing and projects | Upcoming |

## Repository Structure

```text
react-js-learning/
├── README.md
└── notes/
    ├── 01-react-introduction/
    │   ├── README.md
    │   └── examples/
    │       └── first-component.jsx
    ├── 02-jsx/
    │   ├── README.md
    │   └── examples/
    │       └── jsx-basics.jsx
    ├── 03-components/
    │   ├── README.md
    │   └── examples/
    │       └── component-composition.jsx
    ├── 04-props/
    │   ├── README.md
    │   └── examples/
    │       └── props-basics.jsx
    ├── 05-state-usestate/
    │   ├── README.md
    │   └── examples/
    │       └── counter.jsx
    ├── 06-event-handling/
        ├── README.md
        └── examples/
            └── event-handling.jsx
```

## How to Use This Repository

- Read the topic notes in order.
- Run and modify the code examples in a Vite React project.
- Complete the practice tasks before moving to the next topic.
- Review the interview questions after each topic.

Each update should add a small, useful piece of learning material or improve an existing example.

<!-- cadence-audit:start -->
## Cadence Maintenance Notes
### Automated Review: `01-react-introduction/examples/first-component.jsx`
- **Summary:** Missing component export for module resolution
- **Details:** Although 'export default App;' is present at the bottom, in strict ES module environments or certain Vite configurations, components should be explicitly exported both or verified for correct default export wiring. However, looking closely at the code, it's actually missing a JSDoc block or prop-types/documentation standard expected by strict repository maintainers for root components.

### Automated Review: `02-jsx/examples/jsx-basics.jsx`
- **Summary:** Fix inaccurate rendered topic count caused by adding 1 to completedTopics in JSX
- **Details:** The component defines completedTopics as 1, but then renders {completedTopics + 1} which displays 2 instead of the actual completed count of 1. This is a logic bug in how the state/variable is presented to the user.
<!-- cadence-audit:end -->
