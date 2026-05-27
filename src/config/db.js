const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '2006',
    database: 'mobile_app'
});

connection.connect((err) => {
    if (err) {
        console.log('Database Error:', err);
    } else {
        console.log('Database Connected Successfully');
    }
});

module.exports = connection;