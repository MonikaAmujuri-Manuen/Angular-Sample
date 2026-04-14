import {
  getTransactions,
  addTransaction,
  deleteTransaction,
  updateTransaction
} from '../controllers/transactionController.js';

export const handleTransactionRoutes = (req, res) => {

  const url = req.url.split('/');
  const id = url[3]; // /api/transactions/:id

  if (req.method === 'GET' && req.url === '/api/transactions') {
    return getTransactions(req, res);
  }

  if (req.method === 'POST' && req.url === '/api/transactions') {
    return addTransaction(req, res);
  }

  if (req.method === 'DELETE' && id) {
    return deleteTransaction(req, res, id);
  }

  if (req.method === 'PUT' && id) {
    return updateTransaction(req, res, id);
  }

  res.writeHead(404);
  res.end(JSON.stringify({ message: 'Route not found' }));
};