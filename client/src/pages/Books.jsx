import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./style.css";
const Books = () => {
  const [books, setBooks] = useState([]);
  console.log(books);
  // fetching data from backend using useEffect
  // beacause we want to fetch data only once
  useEffect(() => {
    const fetchAllBooks = async () => {
      const response = await axios.get("http://localhost:3000/books");
      setBooks(response.data);
      //   console.log(response.data);
    };
    fetchAllBooks();
  }, []);
  const handleDelete = async (id) => {
    try {
      const response = await axios.delete("http://localhost:3000/books/" + id);
      window.location.reload();
      console.log(response);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div className="book-container">
      <div className="bookList">
        {books.map((book) => (
          <div className="book" key={book.id}>
            <h3>{book.title}</h3>
            <p>{book.description}</p>
            <p>{book.price}</p>
            {/* {book.cover && <image src={book.cover} />} */}
            <button onClick={() => handleDelete(book.id)}>Delete</button>
            <button>
              <Link to={`/update/${book.id}`}>Update</Link>
            </button>
          </div>
        ))}
      </div>
      <button>
        <Link to="/add">Add More Books</Link>
      </button>
    </div>
  );
};

export default Books;
