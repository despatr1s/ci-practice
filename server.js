const http = require('http');

const server = http.createServer((req, res) => {
  res.end('Hello from ci-practice! Version 3 BROKEN\n');
});

server.listen(8080, () => console.log('Server started on port 8080'));
