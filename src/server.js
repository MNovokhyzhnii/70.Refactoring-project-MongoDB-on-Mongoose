require("dotenv").config();
const express = require("express");
const { connectDB } = require("./config/db");

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// routes
app.use("/", require("./routes/pages"));
app.use("/api/items", require("./routes/items")); /

const PORT = process.env.PORT || 3000;

connectDB()
  .then(() => {
    app.listen(PORT, () => console.log(`🚀 Server started on :${PORT}`));
  })
  .catch((err) => {
    console.error("❌ DB connection error:", err);
    process.exit(1);
  });
