import fs from 'fs';

const filePath = './data/transactions.json';

const getData = () => {
  const data = fs.readFileSync(filePath);
  return JSON.parse(data);
};

const saveData = (data) => {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};

export const getTransactions = (req, res) => {
  const transactions = getData();

  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(transactions));
};

export const addTransaction = (req, res) => {
  let body = '';

  req.on('data', chunk => {
    body += chunk.toString();
  });

  req.on('end', () => {
    const transactions = getData();

    const newTx = JSON.parse(body);
    newTx.id = Date.now();

    transactions.push(newTx);

    saveData(transactions);

    res.writeHead(201, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(newTx));
  });
};

export const deleteTransaction = (req, res, id) => {
  let transactions = getData();

  transactions = transactions.filter(t => t.id != id);

  saveData(transactions);

  res.writeHead(200);
  res.end(JSON.stringify({ message: 'Deleted' }));
};

export const updateTransaction = (req, res, id) => {
  let body = '';

  req.on('data', chunk => {
    body += chunk.toString();
  });

  req.on('end', () => {
    let transactions = getData();

    const updated = JSON.parse(body);

    transactions = transactions.map(t =>
      t.id == id ? { ...t, ...updated } : t
    );

    saveData(transactions);

    res.writeHead(200);
    res.end(JSON.stringify(updated));
  });
};