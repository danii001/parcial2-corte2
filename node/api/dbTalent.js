const mysql = require('mysql2/promise');

const dbTalent = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'DB_talent'
});

module.exports = dbTalent;