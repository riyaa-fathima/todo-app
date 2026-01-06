const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const TaskRoutes = require("./routes/TaskRoute");

const app = express();
app.use(cors());
app.use(express.json());

connectDB();
app.use("/task", TaskRoutes);
app.listen(3000, () => console.log("Server running on port 3000"));
