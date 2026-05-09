const exec = require('child_process').exec;  
exec('c:\\nodejs\\my.bat', (err, stdout, stderr) => {  
  if (err) {  
    console.error(err);  
    return;  
  }  
  console.log(stdout);  
});  