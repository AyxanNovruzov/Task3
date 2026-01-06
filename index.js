const express = require('express');
const app = express();

// İşçilər massivi
const employees = [
  { id: 1, name: 'Ayxan', age: 20 },
  { id: 2, name: 'Vəli', age:  25 },
  { id: 3, name: 'Emral', age: 29 }
];

// GET sorğusu
app.get('/employees', (req, res) => {
  res.json(employees);
});

// Serveri işə sal
app.listen(3000, () => {
  console.log('Server işləyir..');
});
