import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

let items = [
  { id: 1, name: "Apples" },
  { id: 2, name: "Bananas" },
];

// GET all
app.get("/api/items", (req, res) => {
  res.json(items);
});

// POST create
app.post("/api/items", (req, res) => {
  // console.log(req.body);
  
  const newItem = { id: Date.now(), name: req.body.name };
  items.push(newItem);
  res.json(newItem);
});

// PUT update
app.put("/api/items/:id", (req, res) => {
  // console.log(req.params);
  
  const id = parseInt(req.params.id);
  items = items.map(item => item.id === id ? { ...item, name: req.body.name } : item);
  res.json({ message: "Item updated" });
});

// DELETE remove
app.delete("/api/items/:id", (req, res) => {
  // console.log(req.params);
  
  const id = parseInt(req.params.id);
  items = items.filter(item => item.id !== id);
  res.json({ message: "Item deleted" });
});

app.listen(5000, () => console.log("✅ Server running on port 5000"));



 