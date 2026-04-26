const http = require('http');
const fs = require('fs');
const FILE = './data.json';

const server = http.createServer((req, res) => {

if (req.method === 'POST' && req.url === '/items') {
    let body = '';

    req.on('data', chunk => {
        body += chunk;
    });

    req.on('end', () => {
        const newItem = JSON.parse(body);

        fs.readFile(FILE, 'utf8', (err, data) => {
            const items = data ? JSON.parse(data) : [];

            newItem.id = Date.now();
            items.push(newItem);

            fs.writeFile(FILE, JSON.stringify(items, null, 2), () => {
                res.writeHead(201);
                res.end('Created');
            });
        });
    });
}

});
server.listen(3000, () => {
    console.log('Server running on port 3000');
});