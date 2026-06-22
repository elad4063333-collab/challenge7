const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('ברוכים הבאים');
});

app.get('/about', (req, res) => {
  res.send('אלעד פולק');
});

app.get('/api/time', (req, res) => {
  res.json({
    time: new Date().toLocaleTimeString(),
    date: new Date().toLocaleDateString()
  });
});

app.get('/api/greeting?name=Sara', (req, res) => {
  res.send('לשרה היקרה,
מאחל לך הרבה בריאות, אושר, הצלחה ושמחה בכל יום מחדש, שתמיד תגשימי את כל חלומותייך ותזכי לנחת ואהבה מכל הסובבים אותך. 💐✨
');
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});