const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const routes = require("./routes/routes");
app.use("/api", routes);

app.get("/", (req, res) => {
  res.json({
    status: true,
    message: "Rakib Ramadan API Running 🌙"
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running on " + PORT));
