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
- **Summary:** Missing JSX syntax for closing tag in HTML element
- **Details:** The <p> element is not self-closed or properly closed with </p>, which causes a JSX syntax error.

### Automated Review: `02-jsx/examples/jsx-basics.jsx`
- **Summary:** Input field is hardcoded to readOnly and static, preventing user interaction despite being labeled as a goal input.
- **Details:** The input field for 'My next goal' is tied to a constant `nextGoal` and has the `readOnly` attribute. This means the user cannot edit the value, which defeats the purpose of an input field labeled 'My next goal'. It should be a controlled component with state to allow user input.
<!-- cadence-audit:end -->
