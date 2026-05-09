const http = require('http');

// In-memory "database" (array of items)
let items = [
    { id: 1, name: 'Item 1', description: 'This is item 1' },
    { id: 2, name: 'Item 2', description: 'This is item 2' }
];

// Create an HTTP server
const server = http.createServer((req, res) => {
    // Set default response header
    res.setHeader('Content-Type', 'application/json');

    // Handle GET request to retrieve all items
    if (req.method === 'GET' && req.url === '/items') {
        res.statusCode = 200;
        res.end(JSON.stringify(items));

    // Handle POST request to add a new item
    } else if (req.method === 'POST' && req.url === '/items') {
        let body = '';
        req.on('data', chunk => {
            body += chunk;
        });
        req.on('end', () => {
            const newItem = JSON.parse(body);
            newItem.id = items.length + 1;  // Assign a new ID
            items.push(newItem);
            res.statusCode = 201;  // Created
            res.end(JSON.stringify({ message: 'Item added successfully' }));
        });

    // Handle DELETE request to remove an item by ID
    } else if (req.method === 'DELETE' && req.url.startsWith('/items/')) {
        const itemId = parseInt(req.url.split('/')[2]);
        items = items.filter(item => item.id !== itemId);
        res.statusCode = 200;
        res.end(JSON.stringify({ message: 'Item deleted successfully' }));

    // Handle 404 Not Found
    } else {
        res.statusCode = 404;
        res.end(JSON.stringify({ error: 'Route Not Found' }));
    }
});

// Specify the port and host for the server
const port = 3000;
const host = '127.0.0.1';

// Start the server
server.listen(port, host, () => {
    console.log(`API Server running at http://${host}:${port}/`);
});