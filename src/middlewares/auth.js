const auth =
  ("/auth",
  (req, res, next) => {
    const token = "absca";
    const isAuthenticated = token === "abca";

    if (!isAuthenticated) {
      return res.send("Unauthorized");
    } else {
      next();
    }
  });

module.exports = auth;
