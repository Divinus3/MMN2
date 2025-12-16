const express = require('express');
const router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {

  
  // Hole die ersten 3 Medieninhalte aus der Datenbank
 // const mediaData = getMediaFromDataBaseAsJSON(5);
 const mediaData =[
  { url: 'images/fishonside.jpg', annotation: 'Fish on side'},
  { url: 'images/fishmirror.jpg', annotation: 'Fish Mirror'},
  { url: 'images/fishpickles.jpg', annotation: 'Fish Pickles'},
]


  // Rendere das Pug-Template 'dynamicMedia' mit den Medien-Daten
  res.render('dynamicMedia', { title: 'Home', mediaData });
});

module.exports = router;