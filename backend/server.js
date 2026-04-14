import http from 'http';
import { handleTransactionRoutes } from './routes/transactionRoutes.js';

const server = http.createServer((req, res) => {

  
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    return res.end();
  }

  // Routes
  if (req.url.startsWith('/api/transactions')) {
    handleTransactionRoutes(req, res);
  } else {
    res.writeHead(404);
    res.end(JSON.stringify({ message: 'Not Found' }));
  }

});

server.listen(5000, () => {
  console.log('Server running on http://localhost:5000');
});