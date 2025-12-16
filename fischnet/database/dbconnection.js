const mysql = require('mysql');

const connection = {
    host: 'localhost',
    port: '3306',
    user: 'root',
    password: '',
    database: 'mmndb',
};

const connect = function(){
    const conn = mysql.createConnection(connection);
    conn.connect();
    return conn;
};

module.exports.connect = connect;