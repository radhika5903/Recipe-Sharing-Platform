
// const mongoose = require('mongoose');

// const bookSchema = new mongoose.Schema({
//   title: { type: String, required: true },
//   author: { type: String, required: true },
//   coverImage: { type: String },
//   story: { type: String, required: true },
//   user: { type: mongoose.Schema.Types.ObjectId, ref: 'User ' }, // Ensure no trailing space
//   feedbacks: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Feedback' }] // Optional: Reference to Feedback
// });

// const Book = mongoose.model('Book', bookSchema);
// module.exports = Book;

const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  chef: { type: String, required: true },
  dishImage: { type: String },
  instructions: { type: String, required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  reviews: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Review' }]
});

const Recipe = mongoose.model('Recipe', recipeSchema);
module.exports = Recipe;
