const zlib = require('zlib');  
const gzip = zlib.createGzip();  
const fs = require('fs');  
const inp = fs.createReadStream('c:\\nodejs\\inputdata.txt');  
const out = fs.createWriteStream('c:\\nodejs\\input11.txt.gz');  
inp.pipe(gzip).pipe(out);  