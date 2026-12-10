# Day 8 — Lists and Keys

React commonly renders collections by transforming an array into an array of elements with JavaScript's `map()` method.

## 1. Render a list with `map()`

Return JSX for each item:

```jsx
const names = ["Asha", "Ravi", "Mina"];

function NameList() {
  return (
    <ul>
      {names.map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  );
}
```

## 2. Why does React need keys?

A key is a stable identifier that helps React match items between renders when a list changes.

- Prefer a unique, stable ID from your data, such as `user.id`.
- Keys must be unique among siblings in the same list.
- Do not generate random keys during rendering.
- Avoid array indexes when items can be inserted, removed, or reordered.
- The `key` prop is for React; it is not passed to the component as a normal prop.

## 3. Render objects

```jsx
const users = [
  { id: 101, name: "Asha" },
  { id: 102, name: "Ravi" },
];

function UserList() {
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

## 4. Filter before rendering

Use `filter()` before `map()` when only some items should appear:

```jsx
{users
  .filter((user) => user.active)
  .map((user) => <li key={user.id}>{user.name}</li>)}
```

## 5. Empty lists

Handle the empty state explicitly:

```jsx
{users.length === 0 ? <p>No users found.</p> : <UserList />}
```

## 6. Practice tasks

1. Render five book titles using `map()`.
2. Change the data to objects with unique IDs and use each ID as the key.
3. Filter the list to show only available books.
4. Display a message when the filtered list is empty.
5. Add, remove, and reorder items; observe why stable keys matter.

## 7. Interview questions

**Q1. Why do list items need keys in React?**  
Keys help React identify which items changed, were added, or were removed between renders.

**Q2. Why is using an array index as a key discouraged for changing lists?**  
After an insertion or reorder, an index can refer to a different item. This can associate component state or DOM updates with the wrong item.

**Q3. Can two sibling elements have the same key?**  
They should not. Keys must be unique among siblings in a rendered list.

**Q4. Is `key` available inside the child component through props?**  
No. React uses `key` internally. Pass the ID separately if the child needs it.

## Quick Revision

- Use `map()` to turn arrays into JSX.
- Give each list item a stable, unique key.
- Prefer data IDs over array indexes for dynamic lists.
- Use `filter()` to select items before rendering.
- Provide an explicit empty state when useful.
