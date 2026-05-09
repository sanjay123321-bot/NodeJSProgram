// udp_server.js
const dgram = require('dgram');
const server = dgram.createSocket('udp4');

// Port and host where the server will listen
const PORT = 41234;
const HOST = 'localhost';

// Listening for messages
server.on('message', (msg, rinfo) => {
  console.log(`Server received: ${msg} from ${rinfo.address}:${rinfo.port}`);
});

// Bind server to the specified host and port
server.bind(PORT, HOST, () => {
  console.log(`Server is listening on ${HOST}:${PORT}`);
});