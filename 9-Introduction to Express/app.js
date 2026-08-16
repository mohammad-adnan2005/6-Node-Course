// External Module
const express = require("express");

// Local Module
const requestHandler = require("./user");

const app = express();

app.use("/", (req, res, next) => {
  // ye next ki wjh se next line pe jayega, phle ne apna kam kr lia ab aap next ko de skte h.
  console.log("Came in first middleware", req.url, req.method);
  // res.send("<p>Came form first middleware</p>");
  // send ke bad aap next ka use nhi kr skte h.
  next();
});

app.get("/submit-details", (req, res, next) => {
  console.log("Came in second middleware", req.url, req.method);
  res.send("<p>Welcome to Complete Coding Nodejs series</p>");
});

app.post("/", (req, res, next) => {
  console.log("Came in another middleware", req.url, req.method);
  res.send("<p>Came form another middleware</p>");
});

const PORT = 3002;
app.listen(PORT, () => {
  console.log(`Server running on address http://localhost:${PORT}`);
});
