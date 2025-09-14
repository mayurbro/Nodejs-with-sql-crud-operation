import express from "express";
import mysql from "mysql";
import cors from "cors";
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Mayur@456",
  database: "test",
});

const app = express();
app.use(express.json());
app.use(cors());
app.get("/", (req, res) => {
  return res.json("hello");
});
app.get("/books", (req, res) => {
  const query = "SELECT * FROM books";

  db.query(query, (err, data) => {
    if (err) {
      return res.json(err);
    }
    return res.json(data);
  });
});
app.post("/books", (req, res) => {
  const q =
    "insert into books(`id`,`title`,`description`,`cover`,`price`) values(?)";
  const values = [
    req.body.id,
    req.body.title,
    req.body.description,
    req.body.cover,
    req.body.price,
  ];
  db.query(q, [values], (err, data) => {
    if (err) {
      return res.json(err);
    }
    return res.json({ data, message: "Books added successfully" });
  });
});

app.put("/books:id", (req, res) => {
  const { id } = req.params;
  const q =
    "update books  set `title` = ?, `description` = ?, `cover` = ?, `price` = ?  where id = ?";
  const values = [
    req.body.title,
    req.body.description,
    req.body.cover,
    req.body.price,
  ];
  db.query(q, [...values, id], (err, data) => {
    if (err) {
      return res.json(err);
    }
    return res.json("books cover updated successfully");
  });
});

app.delete("/books/:id", async (req, res) => {
  const { id } = await req.params;
  const q = "delete from books where id = ?";
  db.query(q, [id], (err, data) => {
    if (err) {
      res.json(err);
    }
    res.json("delete successfully");
  });
});
app.listen(3000, () => {
  console.log("Server started on port 3000");
});
