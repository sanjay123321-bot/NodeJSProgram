setInterval(function() {  
 console.log("setInterval: Hey! 1 millisecond completed!..");   
}, 1000);  

var i =0;  
console.log(i);  
setInterval(function(){  
i++;  
console.log(i);  
}, 1000);   

setTimeout(function() {   
console.log("setTimeout: Hey! 1000 millisecond completed!..");  
}, 1000);  