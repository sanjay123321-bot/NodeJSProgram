// Importing the http module
const http = require('http');

// Creating a server
const server = http.createServer((req, res) => {
    // Setting the content type to HTML
    res.writeHead(200, {
        'Content-Type': 'text/html'
    });

    // Sending the HTML response
    res.end('<h1>Hello Nipstec Limited</h1>');
});

// Listening on port 8081
const PORT = 8081;
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
});