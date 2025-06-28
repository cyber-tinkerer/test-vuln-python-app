const _ = require('lodash');
const express = require('express');
const moment = require('moment');

const app = express();

app.get('/', (req, res) => {
  res.send('Vulnerable Node App! ' + moment().format());
});

app.listen(3000, () => {
  console.log('App running on port 3000');
}); 