const zlib = require('zlib');  
const gzip = zlib.createGzip();  
const fs = require('fs');  
const inp = fs.createReadStream('c:\\nodejs\\inpu11t.txt.gz');  
const out = fs.createWriteStream('c:\\nodejs\\input22.txt');  
inp.pipe(gzip).pipe(out);  