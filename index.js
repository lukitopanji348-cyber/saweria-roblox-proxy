const express = require("express");
const app = express();
app.use(express.json());

let queue = [];

app.post("/saweria-webhook", (req, res) => {
  const data = req.body;
  if (data && data.amount_raw) {
    queue.push({
      id: data.id || Date.now().toString(),
      donor: data.donator_name || "Anonim",
      amount: Number(data.amount_raw) || 0,
      message: data.message || ""
    });
  }
  res.status(200).send("OK");
});

app.get("/roblox-poll", (req, res) => {
  const toSend = [...queue];
  queue = [];
  res.json(toSend);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Proxy Saweria berjalan di port " + PORT));
