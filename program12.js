console.clear()
const assert = require('assert');

let x = 5;
let y =6;

try {

    // Checking condition
    assert(x == y);
	console.log(
        `${x} is  equal to ${y}`);
}
catch {

    // Error output
    console.log(
        `${x} is not equal to ${y}`);
}