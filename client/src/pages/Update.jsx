import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
const Update = () => {
  const [book, setBook] = useState({
    title: "",
    description: "",
    cover: "",
    price: 0,
  });
  console.log(book);
  const navigate = useNavigate();

  const handleOnchange = (e) => {
    setBook((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  //   handleling form data
  const location = useLocation();
  const id = location.pathname.split("/")[2];
  console.log(id);
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.put("http://localhost:3000/books" + id, book);
      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div>
      <h4>Add Books To Library</h4>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          name="title"
          onChange={handleOnchange}
        />
        <input
          type="text"
          placeholder="Description"
          name="description"
          onChange={handleOnchange}
        />
        <input
          type="text"
          placeholder="Cover"
          name="cover"
          onChange={handleOnchange}
        />
        <input
          type="number"
          placeholder="Price"
          name="price"
          onChange={handleOnchange}
        />

        <button type="submit">Add</button>
      </form>
    </div>
  );
};

export default Update;
