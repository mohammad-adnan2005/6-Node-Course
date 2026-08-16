const http = require("http");
const requestHandler = require("./user");
const server = http.createServer(requestHandler);
// yhn req handler ka naam change krke bhi pass kr skta hu
// userRequestHandler ki  jgh mene requestHandler kr diya

const PORT = 3001;
server.listen(PORT, () => {
  console.log(`Server running on address http://localhost:${PORT}`);
});
