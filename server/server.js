const express = require("express");
const path = require("path");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ⭐ Serve uploaded images
app.use("/uploads", express.static(path.join(__dirname, "src/uploads")));

// Routes
app.use("/auth", require("./src/routes/auth"));
app.use("/memes", require("./src/routes/memes"));

// Start server
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
