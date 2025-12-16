const express = require('express');
const router = express.Router();

const Hashes = require('jshashes');
const SHA256 = new Hashes.SHA256;

const connection = require('../database/dbconnection');
const conn = connection.connect();

router.post('/', function (req,res){
    let newUsername = req.body.username;
    let newPassword = req.body.password;
    let hashedPassword = SHA256.hex(newPassword)

    let sql = "INSERT INTO users (username,password_hash) VALUES (?, ?);";
    let values = [newUsername,hashedPassword];

    req.db = conn;
    req.db.query(sql,values, (err) => {
        if (err) {
            res.status(500).send({
                message: "Database is currently not accessible."
            });
            return;
        }
    });
    res.status(201).send({
        message: "Profile successfully created."
    });
})

module.exports = router;