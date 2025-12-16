const express = require('express');
const router = express.Router();
const connection = require('../database/dbconnection');

const conn = connection.connect();

const count = 3;
let currentCount = count;

router.get('/:offset', function(req, res) {
    offset = req.params.offset;

    let interval = Number(offset) + count;
    let countQuery = "SELECT COUNT(*) AS count FROM multimedia_contents WHERE content_id >= ? AND content_id < ?;"
    let values = [offset, interval];

    req.db = conn;
    req.db.query(countQuery,values, (err, result) => {
        if (err) {
            res.status(500).send({
                message: "Database is currently not accessible."
            });
            return;
        }
        
        currentCount = result[0].count;
    });

    let contentQuery = "SELECT * FROM multimedia_contents WHERE content_id >= ? AND content_id < ?;"

    req.db.query(contentQuery,values, (err, result) => {
        if (err) {
            res.status(500).send({
                message: "Database is currently not accessible."
            });
            return;
        }

        let meta = {
            'count': currentCount,
            'offset': Number(offset)
        }

        res.status(200).json({...meta, ...result});
    });
});

module.exports = router;