const express = require("express");

const app = express();

// Middleware
app.use(express.json());

// Routes
const userRoutes = require("./routes/user.routes");
const postRoutes = require("./routes/post.routes");

// Mount Routes
app.use("/users", userRoutes);
app.use("/posts", postRoutes);

// Test Route
app.get("/", (req, res) => {
  res.json({ message: "API is running 🚀" });
});

module.exports = app;