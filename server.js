// Startup file for cPanel "Setup Node.js App" (Phusion Passenger).
// Prerequisite: `npm run build` output (.next/) must exist next to this file.

const { createServer } = require('http');
const next = require('next');

const port = parseInt(process.env.PORT, 10) || 3000;
const app = next({ dev: false, hostname: 'localhost', port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  createServer((req, res) => handle(req, res)).listen(port, (err) => {
    if (err) throw err;
    console.log(`> DOV Endüstriyel site ready on port ${port}`);
  });
});
