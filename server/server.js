const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

require("dotenv").config();

const employeeRoutes = require("./routes/employeeRoutes");

const app = express();

app.use(cors());
app.use(express.json());


// TEST ROUTE
app.get("/", (req, res) => {
  res.send("Backend Running");
});


// MONGODB CONNECTION
mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log("MongoDB Connected");
})
.catch((err) => {
  console.log("MongoDB Error:", err);
});


// ROUTES
app.use("/api/employees", employeeRoutes);


// SERVER
app.listen(5000, () => {
  console.log("Server running on port 5000");
});