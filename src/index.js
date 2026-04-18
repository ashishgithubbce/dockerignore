const express = require("express");
const app = express();
const port = process.env.PORT || 5000;
//getting value from environment variable or Get the port number from environment settings
app.get("/", (req, res) => {
  res.send(`${process.env.APP_NAME}`);
});
app.listen(port, () => {
  console.log(`server is listening on port ${port}`);
});
