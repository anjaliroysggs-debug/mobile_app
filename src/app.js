const express = require('express');
const cors = require('cors');

require('dotenv').config();
require('./config/db');

const employeeRoutes = require('./routes/employeeRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/status', (req, res) => {
    res.send('API Running Successfully');
});

app.use('/api/employees', employeeRoutes);

module.exports = app;
