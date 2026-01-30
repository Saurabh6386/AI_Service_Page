require("dotenv").config();
const express = require("express");
const path = require("path");
const connectDB = require("./config/db");
const indexRoutes = require("./routes/indexRoutes");
const app = express();

connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "public")));

app.use("/", indexRoutes);

app.listen(3000, () => {
  console.log(`Server running on port: ${PORT}`);
});
