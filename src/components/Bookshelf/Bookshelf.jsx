// src/components/Bookshelf/Bookshelf.jsx

import { useState } from 'react';

function Bookshelf() {
  // State to store the list of books
  const [books, setBooks] = useState([]);

  // State to store the data for a new book being added
  const [newBook, setNewBook] = useState({
    title: '',
    author: ''
  });

  // Updates the form's state as the user types
  function handleInputChange(event) {
    const { name, value } = event.target;
    setNewBook({
      ...newBook,
      [name]: value
    });
  }

  // Handles form submission
  function handleSubmit(event) {
    event.preventDefault();
    setBooks([...books, newBook]);
    setNewBook({
      title: '',
      author: ''
    });
  }

  return (
    <div className="bookshelfDiv">
      <div className="formDiv">
        <h3>Add a Book</h3>
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="title">Title:</label>
            <input
              id="title"
              name="title"
              type="text"
              value={newBook.title}
              onChange={handleInputChange}
              placeholder="Enter book title"
              required
            />
          </div>
          <div>
            <label htmlFor="author">Author:</label>
            <input
              id="author"
              name="author"
              type="text"
              value={newBook.author}
              onChange={handleInputChange}
              placeholder="Enter author's name"
              required
            />
          </div>
          <button type="submit">Add Book</button>
        </form>
      </div>

      <div className="bookCardsDiv">
        {books.map((book, index) => (
          <div key={index} className="bookCard">
            <h4>{book.title}</h4>
            <p>{book.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Bookshelf;
