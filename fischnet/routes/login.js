const express = require('express');
const router = express.Router();

const Hashes = require('jshashes');
const SHA256 = new Hashes.SHA256;

const connection = require('../database/dbconnection');
const conn = connection.connect();

router.post('/', function (req, res){
    let username = req.body.username;
    let password = req.body.password;
    let hashedPassword = SHA256.hex(password);

    let sql = "SELECT * FROM users WHERE username = ?;";
    let values = [username];

    req.db = conn;
    req.db.query(sql,values, (err, result) => {
        if (err) {
            res.status(500).send({
                message: "Database is currently not accessible."
            });
            return;
        }
        if (result.length == 0) {
            res.status(404).send({
                message: "The username does not exist."
            });
            return;
        }
        if (result[0].password_hash != hashedPassword) {
            res.status(403).send({
                message: "The password does not match the username."
            });
            return;
        }
        if (result[0].password_hash == hashedPassword) {
            res.status(200).json({username, password});
            return;
        }
    })
})

module.exports = router;