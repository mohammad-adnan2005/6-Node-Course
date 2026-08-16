console.log("Adnan Khan");
// run krne k liye (node aur file ka name)

const fs = require("fs");
fs.writeFile("output.txt", "Writting File", (err) => {
  if (err) console.log("Error occurred");
  else console.log("File Written Successfully");
});

// writeFile ka matlab kisi file mein data (text ya content) likhna ya save karna hota hai. Yeh Node.js ke fs (File System) module ka ek function hai jo naya file bana kar usme data dalta hai ya purane file ke data ko badal (overwrite) deta hai.