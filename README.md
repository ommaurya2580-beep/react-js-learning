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
### Automated Review: `02-jsx/examples/jsx-basics.jsx`
- **Summary:** Fix inaccurate calculation displayed in completed topics count.
- **Details:** The code displays `completedTopics + 1` instead of the actual `completedTopics` value, which creates a misleading UI showing 2 completed topics when only 1 is actually completed.
<!-- cadence-audit:end -->
