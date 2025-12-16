const express = require('express');
const router = express.Router();

router.get('/', function(req, res, next) {
    res.render('apiDoc', {title: 'API Documentation'})
});

module.exports = router;