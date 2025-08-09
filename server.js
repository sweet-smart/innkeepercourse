const express = require("express"); // Import express

const app = express(); // Create Express app

// Root route
app.get("/", (req, res) => {
  res.send("Welcome to Backend World!");
});

// About route
app.get("/about", (req, res) => {
  res.send("About us");
});

// Contact route
app.get("/contact", (req, res) => {
  res.send("Contact us");
});

// Define port number properly
const PORT = 3000;

// Start server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
