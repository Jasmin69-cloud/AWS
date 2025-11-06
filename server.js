const express = require('express');
const os = require('os');
const app = express();
const port = process.env.PORT || 4000;

app.get('/api/hello', (req, res) => {
  res.json({ msg: 'Hello from backend!', host: os.hostname() });
});

app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

app.listen(port, () => {
  console.log(`Backend listening on ${port}`);
});
