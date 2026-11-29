// ### Load Mongoose to define the food-entry schema and model.
let mongoose = require('mongoose');

// ### Describe the fields stored in each food entry.
let foodEntrySchema = new mongoose.Schema({
    foodName: {
        type: String,
        required: true
    },

    // ### Restrict the meal type to the choices used by our form.
    mealType: {
        type: String,
        required: true,
        enum: ['Breakfast', 'Lunch', 'Dinner', 'Snack']
    },

    date: {
        type: Date,
        required: true
    },

    // ### Require nutrition values and allow zero, but reject negatives.
    calories: {
        type: Number,
        required: true,
        min: 0
    },

    protein: {
        type: Number,
        required: true,
        min: 0
    },

    carbohydrates: {
        type: Number,
        required: true,
        min: 0
    },

    fat: {
        type: Number,
        required: true,
        min: 0
    },

    // ### Additional notes are optional.
    notes: {
        type: String
    }
});

// ### Export the model and explicitly use the foodentries collection.
module.exports = mongoose.model(
    'FoodEntry',
    foodEntrySchema,
    'foodentries'
);