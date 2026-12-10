const books = [
  { id: "b-101", title: "The Pragmatic Programmer", available: true },
  { id: "b-102", title: "Clean Code", available: false },
  { id: "b-103", title: "You Don't Know JS", available: true },
];

function BookList() {
  const availableBooks = books.filter((book) => book.available);

  return (
    <section>
      <h2>Available books</h2>

      {availableBooks.length === 0 ? (
        <p>No books are currently available.</p>
      ) : (
        <ul>
          {availableBooks.map((book) => (
            <li key={book.id}>{book.title}</li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default BookList;
