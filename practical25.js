var fs = require("fs");  
var zlib = require('zlib');  
// Decompress the file input.txt.gz to input.txt  
fs.createReadStream('c:\\nodejs\\input.txt.gz')  
  .pipe(zlib.createGunzip())  
  .pipe(fs.createWriteStream('c:\\nodejs\\inputunzip.txt'));  
  console.log("File Decompressed.");  