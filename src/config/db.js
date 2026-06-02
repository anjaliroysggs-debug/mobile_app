const mysql = require('mysql2');
require('dotenv').config();

const connection = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '2006',
    database: process.env.DB_NAME || 'mobile_app',
    port: 3306
});

connection.connect((err) => {
    if (err) {
        console.log('Database Error:', err);
    } else {
        console.log('Database Connected Successfully');
    }
});

module.exports = connection;