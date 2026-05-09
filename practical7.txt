// Throws with a ReferenceError because b is undefined  
try {  
  const a = 1;  
  const c = a + b;  
} catch (err) {  
  console.log(err);  
}  