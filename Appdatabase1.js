// Import required modules
const express = require('express');
const mysql = require('mysql');
const bodyParser = require('body-parser');
const bcrypt = require('bcryptjs');

// Create Express app
const app = express();
const port = 3000;

// MySQL database connection
const db = mysql.createConnection({
    host: 'localhost',  // MySQL host
    user: 'root',       // Your MySQL username
    password: 'nipstec',       // Your MySQL password
    database: 'user_db' // Database to connect to
});

// Connect to MySQL
db.connect((err) => {
    if (err) {
        console.error('Error connecting to MySQL:', err);
    } else {
        console.log('Connected to MySQL');
    }
});

// Use body-parser middleware to parse form data
app.use(bodyParser.urlencoded({ extended: true }));

// Route to render the HTML form
app.get('/', (req, res) => {
    res.send(`
        <h2>User Registration Form</h2>
        <form method="POST" action="/register">
            <label>First Name:</label><br>
            <input type="text" name="first_name" required><br><br>
            <label>Last Name:</label><br>
            <input type="text" name="last_name" required><br><br>
            <label>Email:</label><br>
            <input type="email" name="email" required><br><br>
            <label>Password:</label><br>
            <input type="password" name="password" required><br><br>
            <input type="submit" value="Register">
        </form>
    `);
});

// Route to handle form submission
app.post('/register', (req, res) => {
    const { first_name, last_name, email, password } = req.body;

    // Hash the password using bcrypt
    bcrypt.hash(password, 10, (err, hashedPassword) => {
        if (err) {
            return res.status(500).send('Error hashing password');
        }

        // Insert the data into the database
        const query = 'INSERT INTO users (first_name, last_name, email, password) VALUES (?, ?, ?, ?)';
        db.query(query, [first_name, last_name, email, hashedPassword], (err, result) => {
            if (err) {
                return res.status(500).send('Error inserting data into the database');
            }
            res.send('User registered successfully!');
        });
    });
});

// Route to fetch users from the database
app.get('/users', (req, res) => {
    const query = 'SELECT * FROM users';
    db.query(query, (err, results) => {
        if (err) {
            return res.status(500).send('Error retrieving users');
        }
        res.json(results);
    });
});

// Route to update a user's data
app.post('/update', (req, res) => {
    const { id, first_name, last_name, email } = req.body;

    const query = 'UPDATE users SET first_name = ?, last_name = ?, email = ? WHERE id = ?';
    db.query(query, [first_name, last_name, email, id], (err, result) => {
        if (err) {
            return res.status(500).send('Error updating user data');
        }
        res.send('User updated successfully!');
    });
});

// Route to delete a user
app.post('/delete', (req, res) => {
    const { id } = req.body;

    const query = 'DELETE FROM users WHERE id = ?';
    db.query(query, [id], (err, result) => {
        if (err) {
            return res.status(500).send('Error deleting user');
        }
        res.send('User deleted successfully!');
    });
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});


/*CREATE DATABASE user_db;

USE user_db;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    first_name VARCHAR(255) NOT NULL,
    last_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);*/