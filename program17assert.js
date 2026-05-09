const assert = require('assert');

// Function to add two numbers
function add(a, b) {
    return a + b;
}

// Function to subtract two numbers
function subtract(a, b) {
    return a - b;
}

// Function to multiply two numbers
function multiply(a, b) {
    return a * b;
}

// Function to divide two numbers
function divide(a, b) {
    if (b === 0) throw new Error('Cannot divide by zero');
    return a / b;
}

// Test cases using assertions
try {
    assert.strictEqual(add(1, 2), 3, 'Addition failed');
    console.log('Addition Test Passed');

    assert.strictEqual(subtract(5, 3), 2, 'Subtraction failed');
    console.log('Subtraction Test Passed');

    assert.strictEqual(multiply(2, 3), 6, 'Multiplication failed');
    console.log('Multiplication Test Passed');

    assert.strictEqual(divide(6, 2), 3, 'Division failed');
    console.log('Division Test Passed');

    // Test division by zero
    assert.throws(() => divide(6, 3), /Cannot divide by zero/, 'Division by zero did not throw an error');
    console.log('Division by zero Test Passed');
    
} catch (err) {
    console.error(`Test failed: ${err.message}`);
}