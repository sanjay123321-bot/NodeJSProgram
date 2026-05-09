const crypto = require('crypto');  
const secret = 'Nipstec';  
const hash = crypto.createHmac('sha256', secret)  
                   .update('Welcome to Nipstec')  
                   .digest('hex');  
console.log(hash);  