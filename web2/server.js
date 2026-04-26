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

else if (req.method === 'PUT' && req.url.startsWith('/items/')) {
    const id = parseInt(req.url.split('/')[2]);
    let body = '';

    req.on('data', chunk => body += chunk);

    req.on('end', () => {
        const updatedData = JSON.parse(body);

        fs.readFile(FILE, 'utf8', (err, data) => {
            const items = JSON.parse(data || '[]');

            const index = items.findIndex(item => item.id === id);

            if (index !== -1) {
                items[index] = { ...items[index], ...updatedData };

                fs.writeFile(FILE, JSON.stringify(items, null, 2), () => {
                    res.writeHead(200);
                    res.end('Updated');
                });
            } else {
                res.writeHead(404);
                res.end('Item not found');
            }
        });
    });
}
else if (req.method === 'DELETE' && req.url.startsWith('/items/')) {
    const id = parseInt(req.url.split('/')[2]);

    fs.readFile(FILE, 'utf8', (err, data) => {
        const items = JSON.parse(data || '[]');

        const newItems = items.filter(item => item.id !== id);

        fs.writeFile(FILE, JSON.stringify(newItems, null, 2), () => {
            res.writeHead(200);
            res.end('Item deleted');
        });
    });
}
});
server.listen(3000, () => {
    console.log('Server running on port 3000');
});