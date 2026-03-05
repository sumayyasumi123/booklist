import React, { useState } from "react";
import "./App.css";

function App() {
  const [books, setBooks] = useState([]);
  const [newBook, setNewBook] = useState({ name: "", author: "", date: "" });
  const [searchTerm, setSearchTerm] = useState("");
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");

  // Add a new book
  const handleAddBook = () => {
    if (!newBook.name.trim()) return; // Prevent empty book names
    const newEntry = {
      id: books.length + 1,
      name: newBook.name,
      author: newBook.author,
      date: newBook.date,
    };
    setBooks([...books, newEntry]);
    setNewBook({ name: "", author: "", date: "" }); // Clear form
  };

  // Delete a book
  const handleDeleteBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  // Start editing
  const handleEditBook = (id, currentName) => {
    setEditId(id);
    setEditName(currentName);
  };

  // Save edited book
  const handleSaveEdit = (id) => {
    if (!editName.trim()) return; // Prevent empty names
    setBooks(
      books.map((book) =>
        book.id === id ? { ...book, name: editName } : book
      )
    );
    setEditId(null);
    setEditName("");
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditId(null);
    setEditName("");
  };

  // Filter books by search term
  const filteredBooks = books.filter(
    (book) =>
      book.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="App">
      <h1>📚 Book List Management App</h1>

      {/* Add Book Form */}
      <div className="form">
        <input
          type="text"
          placeholder="Book Name"
          value={newBook.name}
          onChange={(e) => setNewBook({ ...newBook, name: e.target.value })}
        />
        <input
          type="text"
          placeholder="Author Name"
          value={newBook.author}
          onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
        />
        <input
          type="date"
          value={newBook.date}
          onChange={(e) => setNewBook({ ...newBook, date: e.target.value })}
        />
        <button onClick={handleAddBook}>Add Book</button>
      </div>

      {/* Search */}
      <div className="search">
        <input
          type="text"
          placeholder="Search by book or author..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Book List Table */}
      {filteredBooks.length === 0 ? (
        <p>No books found</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Book Name</th>
              <th>Author</th>
              <th>Publish Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredBooks.map((book) => (
              <tr key={book.id}>
                <td>{book.id}</td>
                <td>
                  {editId === book.id ? (
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                    />
                  ) : (
                    book.name
                  )}
                </td>
                <td>{book.author}</td>
                <td>{book.date}</td>
                <td>
                  {editId === book.id ? (
                    <>
                      <button onClick={() => handleSaveEdit(book.id)}>
                        Save
                      </button>
                      <button onClick={handleCancelEdit}>Cancel</button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => handleEditBook(book.id, book.name)}
                      >
                        Edit
                      </button>
                      <button onClick={() => handleDeleteBook(book.id)}>
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;
