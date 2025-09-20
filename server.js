const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'dist/product-app')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist/product-app/index.html'));
});

app.listen(4200, () => {
  console.log('Server running on http://localhost:4200');
});