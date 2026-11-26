# Day 1 — React Introduction & Setup

## 1. What is React?

React is a JavaScript library for building user interfaces. It lets us create screens from small, reusable pieces called components.

React is commonly used for single-page applications (SPAs), where the page can update parts of the interface without reloading the whole document.

## 2. Why use React?

- **Component-based:** Break a large UI into small, reusable components.
- **Declarative:** Describe what the UI should look like for the current data.
- **Reusable:** Use the same component in multiple places.
- **Ecosystem:** Routing, forms, data fetching and testing tools are available.
- **Developer tools:** Browser extensions and debugging tools help inspect components.

## 3. What should you know first?

Before learning React, be comfortable with:
- HTML elements and forms
- CSS selectors, layout and responsive design
- JavaScript variables, functions and arrays
- Objects, destructuring and modules
- Array methods such as `map()` and `filter()`
- Promises, `async/await` and ES6 syntax

## 4. Create a React project with Vite

First install a current Node.js LTS release. Check that Node.js and npm are available:

```bash
node -v
npm -v
```

Create a project:

```bash
npm create vite@latest my-react-app -- --template react
cd my-react-app
npm install
npm run dev
```

Open the local URL printed by Vite in your terminal (commonly `http://localhost:5173`).

## 5. Important project files

- `index.html`: The HTML page containing the root element.
- `src/main.jsx`: The JavaScript entry point that mounts React.
- `src/App.jsx`: The main application component.
- `src/index.css` or `src/App.css`: Stylesheets.
- `package.json`: Project metadata, scripts and dependencies.

## 6. Practice tasks

1. Create a Vite React project and run it locally.
2. Find the root element in `index.html`.
3. Open `src/main.jsx` and identify where the App component is rendered.
4. Change the page heading and save the file.
5. Stop and restart the development server.

## 7. Interview questions

**Q1. What is React?**  
React is a JavaScript library used to build component-based user interfaces.

**Q2. Is React a framework?**  
React is generally described as a UI library. Additional tools are commonly used for routing and other application features.

**Q3. What is a Single-Page Application?**  
An SPA loads an initial page and updates its content as the user interacts, rather than requesting a completely new HTML page for every navigation.

**Q4. What is a React component?**  
A component is a reusable piece of UI. In modern React, components are commonly written as JavaScript functions that return JSX.

**Q5. What is Vite?**  
Vite is a frontend build tool and development server that can scaffold and run React projects.

## Quick Revision

- React builds user interfaces from components.
- Components make UI code reusable and easier to maintain.
- Vite can create and run a React starter project.
- `npm install` installs dependencies; `npm run dev` starts the development server.
