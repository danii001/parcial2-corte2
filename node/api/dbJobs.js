const mysql = require('mysql2/promise');

const dbJobs = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'DB_jobs'
});

module.exports = dbJobs;