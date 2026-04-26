const http = require('http');
const fs = require('fs');
const FILE = './data.json';

const server = http.createServer((req, res) => {});
server.listen(3000, () => {
    console.log('Server running on port 3000');
});