var fs = require("fs");  
// Create a readable stream  
var readerStream = fs.createReadStream('c:\\nodejs\\inputdata.txt');  
// Create a writable stream  
var writerStream = fs.createWriteStream('c:\\nodejs\\outputdata.txt');  
// Pipe the read and write operations  
// read input.txt and write data to output.txt  
readerStream.pipe(writerStream);  
console.log("Program Ended");   