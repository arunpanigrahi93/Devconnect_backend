const express = require("express");

const app = express();
const auth = require("./middlewares/auth");
app.use(auth);

app.get("/admin/Alldata", (req, res) => {
  res.send("All data fetched successfully");
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
