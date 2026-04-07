const express = require("express");

const app = express();

app.get(
  "/user",
  (req, res, next) => {
    // res.send("handling 1st get request");
    next();
  },
  (req, res) => {
    res.send("handling 2nd get request");
  },
);

app.post("/user", (req, res) => {
  res.send("Data saved successfully");
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
