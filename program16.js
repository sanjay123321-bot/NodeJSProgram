// Write JavaScript code here
/*rbuf = new Buffer(26); 
var j; 

for (var i = 65, j = 0; i < 90, j < 26; i++, j++) { 
    rbuf[j] = i ; 
} 

console.log( rbuf.toString('ascii'));*/



buf = new Buffer(26);  
for (var i = 0 ; i < 26 ; i++) {  
  //buf[i] = i + 97;  
  buf[i] = i + 65; 

  
}  
console.log( buf.toString('ascii'));       // outputs: abcdefghijklmnopqrstuvwxyz  
console.log( buf.toString('ascii',0,5));   // outputs: abcde  
console.log( buf.toString('utf8',0,5));    // outputs: abcde  
console.log( buf.toString(undefined,0,5)); // encoding defaults to 'utf8', outputs abcde  