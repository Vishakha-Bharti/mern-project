const express = require("express");
const connectDB = require("./config/db");

const app = express();

// 👉 CONNECT DATABASE HERE
connectDB();

// middleware
app.use(express.json());

// 🧠 Fake database (in memory)
let users = [
  { id: 1, name: "Vishakha" },
  { id: 2, name: "Rahul" },
];

// routes

// GET users
app.get("/api/users", (req, res) => {
  res.json(users);
});

// POST user
app.post("/api/users", (req, res) => {
  const newUser = {
    id: users.length + 1,
    name: req.body.name,
  };

  users.push(newUser);

  res.json({
    message: "User added",
    user: newUser,
  });
});

// start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});