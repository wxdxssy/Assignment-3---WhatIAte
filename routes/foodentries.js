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

// ### Display the form for creating a food entry.
router.get('/add', function (req, res, next) {
    res.render('foodentries/add', { title: 'Add Entry' });
});

// ### Save a new food entry submitted through the form.
router.post('/add', async function (req, res, next) {
    try {
        // ### Read the expected fields from the submitted form.
        let newFoodEntry = new FoodEntry({
            foodName: req.body.foodName.trim(),
            mealType: req.body.mealType,
            date: req.body.date,
            calories: req.body.calories,
            protein: req.body.protein,
            carbohydrates: req.body.carbohydrates,
            fat: req.body.fat,
            notes: req.body.notes
        });

        // ### Validate the entry and save it to MongoDB Atlas.
        await newFoodEntry.save();

        // ### Return to the directory to display the saved entry.
        res.redirect('/foodentries');
    } catch (error) {
        // ### Forward validation or database errors to the error handler.
        next(error);
    }
});


// ### Make this router available to the Express application.
module.exports = router;