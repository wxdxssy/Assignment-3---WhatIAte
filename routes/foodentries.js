// ### Load Express and create the food-entry router.
let express = require('express');
let router = express.Router();

// ### Load the model used to access the foodentries collection.
let FoodEntry = require('../models/foodentry');

// ### Retrieve all food entries and display the listing page.
router.get('/', async function (req, res, next) {
    try {
        let foodList = await FoodEntry.find();

        res.render('foodentries/list', {
            title: 'Food Entries',
            foodList: foodList
        });
    } catch (error) {
        // ### Forward database errors to the application's error handler.
        next(error);
    }
});

// ### Make this router available to the Express application.
module.exports = router;