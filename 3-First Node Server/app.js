// const http = require("http");

// function requestListener(req, res) {
//   console.log(req);
// }

// http.createServer(requestListener);
// // Func ka ref hai ye naki call

// New Syntax

// const http = require("http");
// http.createServer(function(req, res) {
//   // anony func
//   console.log(req);
// });

// const http = require("http");

// const server = http.createServer((req, res) => {
//   // Arrow func
//   console.log(req);
// });

// server.listen(3001);

//Port Number(3001):-
//  ek unique number hota hai jo computer par chal rahi kisi specific application ya service ko identify karta hai aur requests ko us application tak pahunchata hai.

const http = require("http");

const server = http.createServer((req, res) => {
  // process.exit(); // stop event loop
});

const PORT = 3001;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
