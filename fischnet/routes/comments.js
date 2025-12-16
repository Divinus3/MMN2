const express = require('express');
const router = express.Router();

const Hashes = require('jshashes');
const SHA256 = new Hashes.SHA256;

const connection = require('../database/dbconnection');
const conn = connection.connect();

// 1. connect to the database and post the comment
router.post('/:contentid', function (req,res){
    let contentid = req.body.contentid;
    let commenttext = req.body.commenttext;
    let username = req.body.username;
    let password = req.body.password;

    //responses for empty parameters
    if (contentid === undefined) {
        res.status(400).send({
            message: "contentid is not definded."
        });
        return;
    }
    if (username === undefined) {
        res.status(400).send({
            message: "userid is not definded."
        });
        return;
    }
    if (password === undefined) {
        res.status(401).send({
            message: "password is not definded."
        });
        return;
    }
    if (commenttext.length == 0) {
        res.status(400).send({
            message: "comment is empty."
        });
        return;
    }

    req.db = conn;

    //verify that the content, which the comment belongs to, exists
    let content_idExistsQuery = "SELECT COUNT(*) AS count FROM multimedia_contents WHERE content_id = ?;";
    let content_idExistsValues = [contentid];
    req.db.query(content_idExistsQuery, content_idExistsValues, function (err,result) {
        if (err) {
            res.status(500).send({
                message: "Database is currently not accessible."
            });
            return;
        }

        if(result[0].count == 0) {
            res.status(404).send({
                message: "content does not exist."
            });
            return;
        }
    });

    //authenticate user before posting a comment
    let hashedPassword = SHA256.hex(password);
    let authQuery = "SELECT * FROM users WHERE username = ? AND password_hash = ?;";
    let authValues = [username, hashedPassword];
    req.db.query(authQuery, authValues, function (err,result) {
        if (err) {
            res.status(500).send({
                message: "Database is currently not accessible."
            });
            return;
        }

        if (result.length == 0) {
            res.status(401).send({
                message: "User could not be authenticated."
            });
            return;
        }
    });

    //post the comment
    let insertQuery = "INSERT INTO comments (content_id, user_id, comment_text) SELECT ?, user_id, ? FROM users WHERE username = ?;"
    let insertValues = [contentid, commenttext, username];

    req.db.query(insertQuery, insertValues, function (err,result) {
        if (err) {
            res.status(500).send({
                message: "Database is currently not accessible."
            });
            return;
        }
    });

    res.status(201).send({
        message: "Comment created."
    });
});

// 2. connect to db retrieve data from table comments
router.get('/:contentid', function (req, res){
    let contentid = req.params.contentid;
    let sql = "SELECT comments.comment_text, users.username FROM users INNER JOIN comments ON users.user_id = comments.user_id WHERE content_id = ? ORDER BY creation_date"

    req.db = conn;

    req.db.query(sql, contentid, function (err, result){
        if (err) {
            res.status(500).send({
                message: "Database is currently not accessible."
            });
            return;
        }

        res.status(200).json({...result});
    })
})

module.exports = router;