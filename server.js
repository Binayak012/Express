const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

const hits = { home: 0, page1: 0, page2: 0 };

app.get("/hits/:page", (req, res) => {
  const page = req.params.page;

  if (!(page in hits)) {
    return res.status(404).send("No such page");
  }

  hits[page] += 1;
  res.send(String(hits[page]));
});

app.use(express.static("public"));

app.listen(PORT, () => console.log(`http://localhost:${PORT}`));
