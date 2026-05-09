var mysql = require('mysql');  
var con = mysql.createConnection({  
  host: "localhost",  
  user: "root",  
  password: "nipstec"  
});  
con.connect(function(err) {  
  if (err) throw err;  
  console.log("Connected!");  
});  

// alter user 'root'@'localhost' identified with mysql_native_password by 'nipstec';
//Query OK, 0 rows affected (0.03 sec)