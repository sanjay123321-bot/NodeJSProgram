//Appdatabase.js
const express = require('express');
const mysql = require('mysql');
const bodyParser = require('body-parser');
const bcrypt = require('bcryptjs');

const app = express();
const port = 3000;

// MySQL database connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root', // Replace with your MySQL username
    password: 'nipstec', // Replace with your MySQL password
    database: 'registration_db',
	connectionLimit:10
});

// Connect to MySQL database
db.connect(err => {
    if (err) {
        console.error('Error connecting to the database: ', err);
    } else {
        console.log('Connected to the MySQL database');
    }
});

// Middleware to parse form data
app.use(bodyParser.urlencoded({ extended: true }));

// Serve the registration form
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
	
});

// Handle form submission
app.post('/register', (req, res) => {
    const { first_name, last_name, email, password } = req.body;

    // Hash the password before storing it
    bcrypt.hash(password, 10, (err, hashedPassword) => {
        if (err) {
            console.error('Error hashing password: ', err);
            res.status(500).send('Internal Server Error');
            return;
        }

        // Insert data into the MySQL database
        const query = 'INSERT INTO users (first_name, last_name, email, password) VALUES (?, ?, ?, ?)';
        db.query(query, [first_name, last_name, email, hashedPassword], (err, results) => {
            if (err) {
                console.error('Error inserting data into the database: ', err);
                res.status(500).send('Internal Server Error');
            } else {
                res.send('Registration successful!');
            }
        });
    });
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});