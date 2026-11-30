// ### Load Express and create the food-entry router.
let express = require('express');
let router = express.Router();

// ### Load the model used to access the foodentries collection.
let FoodEntry = require('../models/foodentry');
// ### Require a Passport login before allowing write operations.
function requireAuthentication(req, res, next) {
  if (!req.isAuthenticated()) {
    return res.redirect('/login');
  }

  next();
}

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
router.get('/add', requireAuthentication, function(req, res, next) {
    res.render('foodentries/add', { title: 'Add Entry' });
});

// ### Save a new food entry submitted through the form.
router.post('/add', requireAuthentication, async function(req, res, next) {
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

// ### Find the selected entry and display its edit form.
router.get('/edit/:id', requireAuthentication, async function(req, res, next) {
    try {
        let foodToEdit = await FoodEntry.findById(req.params.id);

        // ### Handle an entry that has already been removed.
        if (!foodToEdit) {
            return res.status(404).send('Food entry not found.');
        }

        res.render('foodentries/edit', {
            title: 'Edit Entry',
            food: foodToEdit
        });
    } catch (error) {
        // ### Forward database errors to the error handler.
        next(error);
    }
});

// ### Save changes to the selected food entry.
router.post('/edit/:id', requireAuthentication, async function(req, res, next) {
    try {
        // ### Retrieve the existing document using its MongoDB ID.
        let foodToEdit = await FoodEntry.findById(req.params.id);

        if (!foodToEdit) {
            return res.status(404).send('Food entry not found.');
        }

        // ### Replace its field values with the submitted form values.
        foodToEdit.foodName = req.body.foodName.trim();
        foodToEdit.mealType = req.body.mealType;
        foodToEdit.date = req.body.date;
        foodToEdit.calories = req.body.calories;
        foodToEdit.protein = req.body.protein;
        foodToEdit.carbohydrates = req.body.carbohydrates;
        foodToEdit.fat = req.body.fat;
        foodToEdit.notes = req.body.notes;

        // ### Validate and save the existing document.
        await foodToEdit.save();

        // ### Display the directory with the updated values.
        res.redirect('/foodentries');
    } catch (error) {
        // ### Forward validation or database errors to the error handler.
        next(error);
    }
});

// ### Delete the selected food entry after a submitted confirmation.
router.post('/delete/:id', requireAuthentication, async function(req, res, next) {
    try {
        // ### Delete only the document matching the selected ID.
        await FoodEntry.deleteOne({ _id: req.params.id });

        // ### Display the remaining entries.
        res.redirect('/foodentries');
    } catch (error) {
        // ### Forward database errors to the error handler.
        next(error);
    }
});

// ### Make this router available to the Express application.
module.exports = router;