const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/save-json", (req, res) => {
  const { data, filePath } = req.body;

  fs.writeFile(filePath, JSON.stringify(data, null, 2), (err) => {
    if (err) {
      return res.status(500).send("Error saving file");
    }
    res.send("File saved successfully");
  });
});

app.listen(5000, () => console.log("Server running on port 5000"));
