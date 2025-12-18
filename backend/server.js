const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config({ path: __dirname + "/.env" });

const app = express();
app.use(express.json());
app.use(cors());

app.get("/test", (req, res) => res.send("SERVER OK"));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/tasks", require("./routes/taskRoutes"));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error("DB ERROR:", err));

const PORT = 5000;
app.listen(PORT, () => console.log("Server running on port " + PORT));
