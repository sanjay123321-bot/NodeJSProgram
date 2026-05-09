// udp_client.js
const dgram = require('dgram');
const client = dgram.createSocket('udp4');

// Server details
const PORT = 41234;
const HOST = 'localhost';

// Sending a message to the server
const message = Buffer.from('Hello from UDP client');

// Send the message to the server
client.send(message, 0, message.length, PORT, HOST, (err) => {
  if (err) {
    console.log(`Error sending message: ${err}`);
  } else {
    console.log('Message sent to the server');
  }

  // Close the client after sending the message
  client.close();
});