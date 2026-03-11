import { useEffect, useState } from "react";
import Book from "./Book";

export default function Books() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetch("Book.json")
      .then((res) => res.json())
      .then((data) => setBooks(data));
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold text-center">Books</h1>
      <div className="grid gap-8 mt-4 lg:grid-cols-3 md:grid-cols-2 grid-cols-1">
        {books.map((book) => (
          <Book key={book.bookId} book={book}></Book>
        ))}
      </div>
    </div>
  );
}
