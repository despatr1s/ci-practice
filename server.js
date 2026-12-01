const http = require('http');

const server = http.createServer((req, res) => {
  res.end('Hello from ci-practice! Version 1\n');
});

server.listen(8080, () => console.log('Server started on port 8080'));
