const express = require('express');
const mysql = require('mysql2');
const app = express();

// Vulnerable: Hardcoded credentials
const DB_PASSWORD = 'admin123';
const API_KEY = 'sk-1234567890abcdef';

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'admin',
  password: DB_PASSWORD, // Hardcoded password
  database: 'production'
});

app.get('/api/data', (req, res) => {
  const apiKey = req.headers['x-api-key'];
  
  // Vulnerable: Hardcoded API key comparison
  if (apiKey !== API_KEY) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  
  res.json({ data: 'sensitive information' });
});

app.listen(3000, () => console.log('Server running on port 3000'));
