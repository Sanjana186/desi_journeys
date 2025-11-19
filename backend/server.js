const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// POST route to handle contact form
app.post("/api/contact", (req, res) => {
  console.log("Received contact data:", req.body);

  const { name, email, city, message } = req.body;

  if (!name || !email || !city || !message) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const newEntry = { name, email, city, message, date: new Date() };

  fs.appendFile(
    "messages.json",
    JSON.stringify(newEntry) + "\n",
    (err) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: "Failed to save message" });
      }
      res.json({ success: true, message: "Message stored successfully!" });
    }
  );
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
