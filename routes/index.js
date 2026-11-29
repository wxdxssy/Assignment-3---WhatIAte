// ### Create the router for the application's home page.
let express = require('express');
let router = express.Router();

// ### Render the splash page with its navigation title.
router.get('/', function (req, res, next) {
  res.render('index', { title: 'Home' });
});

// ### Export the router for use in config/app.js.
module.exports = router;