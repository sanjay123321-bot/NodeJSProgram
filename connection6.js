var mysql = require('mysql');

var con = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "nipstec",
  database:"nodedelhi"  
});
con.connect(function(err) {  
if (err) throw err;  
con.query("SELECT * FROM employees where id=1", function (err, result) {  
if (err) throw err;  
console.log(result);  
});  
});  
 