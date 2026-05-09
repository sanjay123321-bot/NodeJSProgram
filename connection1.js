var mysql = require('mysql');

var con = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "nipstec",
  connectionLimit:10
});
con.connect(function(err) {  
if (err) throw err;  
console.log("Connected!");  
con.query("CREATE DATABASE nodedelhi", function (err, result) {  
if (err) throw err;  
console.log("Database created");  
});  
});  
