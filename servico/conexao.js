import mysql from 'mysql2/promise';

const pool = mysql.createPool({
    host     : 'localhost',
    user     : 'root',
    password : 'lipenet',
    database : 'leads_db'
});

export default pool;