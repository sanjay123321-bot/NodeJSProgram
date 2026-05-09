querystring = require('querystring');  
const obj1=querystring.parse('name=sanjay&company=nipstec&course=fullstack');  
console.log(obj1);  
const qs1=querystring.stringify({name:'sanjay',company:'nipstec', course:'fullstack'});  
console.log(qs1);  