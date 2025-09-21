const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3001;
const HTML_FILE = 'precise-track-view.html';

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
    console.log(`🌐 Precise Track Server running on http://localhost:${PORT}`);
    console.log(`🚂 Open: http://localhost:${PORT} to view the precise track following system`);
});

process.on('SIGINT', () => {
    console.log('\n🛑 Shutting down Precise Track server...');
    server.close(() => {
        console.log('Precise Track server gracefully terminated.');
        process.exit(0);
    });
});

