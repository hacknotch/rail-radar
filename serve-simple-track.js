const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3002;
const HTML_FILE = 'simple-track-view.html';

const server = http.createServer((req, res) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);

    if (req.url === '/' || req.url === `/${HTML_FILE}`) {
        fs.readFile(path.join(__dirname, HTML_FILE), (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('500 Internal Server Error');
                console.error(`Error serving ${HTML_FILE}:`, err);
            } else {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(data);
            }
        });
    } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 Not Found');
    }
});

server.listen(PORT, () => {
    console.log(`🌐 Simple Track Server running on http://localhost:${PORT}`);
    console.log(`🚂 Open: http://localhost:${PORT} to view the simple track system`);
});

process.on('SIGINT', () => {
    console.log('\n🛑 Shutting down Simple Track server...');
    server.close(() => {
        console.log('Simple Track server gracefully terminated.');
        process.exit(0);
    });
});
