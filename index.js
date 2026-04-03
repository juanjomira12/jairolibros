import express from "express";
import fs, { write } from "fs";
import bodyParser from "body-parser";
const app = express();
app.use(bodyParser.json());

const readData = () => {
  try {
    const data = fs.readFileSync("./db.json", "utf-8");
    return JSON.parse(data);
  } catch (error) {
    console.log(error);
    return { books: [] };
  }
};

app.get("/", (req, res) => {
  res.send("Bienvenido a mi primera API Nodejs!");
});

app.get("/books", (req, res) => {
  const data = readData();
  res.json(data.books);
});
app.get("/books/:id", (req, res) => {
  const  id  = parseInt(req.params.id);
  const data = readData();
  const book = data.books.find((b) => b.id === parseInt(id));
  res.json(book);  
});
app.post("/books", (req, res) => {
  const data = readData();
  const body = req.body;
    const newBook = {
    id: data.books.length + 1,
    ...body,
};
data.books.push(newBook);
writeData(data);
res.json(newBook);
});

app.delete("/books/:id", (req, res) => {
  const data = readData();
  const id =parseInt(req.params.id);
  const bookIndex = data.books.findIndex((book) => book.id === id);
  data.books.splice(bookIndex, 1);
  writeData(data);
  res.json({ message: "libro eliminado correctamente "})

});

app.listen(3000, () => {
  console.log("Servidor corriendo en el puerto 3000");
});
