const express = require("express");

const app = express();

app.use("/", (req, res) => {
  res.send("Home");
});
app.use("/test", (req, res) => {
  res.send("Test page");
});
app.use("/nam", (req, res) => {
  res.send("Namaste page");
});
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
