'use strict';
const express = require('express');
const os = require('os');

const PORT = process.env.PORT || 3000; // port default 3000
const HOST = '0.0.0.0';

const app = express();

app.get('/', (req, res) => {
  res.send(`Hello world from ${os.hostname()} on port ${PORT}\n Acesta este EXEMPLU 3 \n <3`);
});

// optional: healthcheck simplu
app.get('/health', (req, res) => res.status(200).send('OK'));

app.listen(PORT, HOST, () => {
  console.log(`Running on http://${HOST}:${PORT}`);
});
