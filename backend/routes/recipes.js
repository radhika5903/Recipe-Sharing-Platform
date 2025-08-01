

// const express = require('express');
// const multer = require('multer');
// const Book = require('../models/Book');
// const Feedback = require('../models/Feedback'); // Import Feedback model
// const authMiddleware = require('../middleware/authMiddleware');
// const path = require('path');
// const User = require('../models/User');

// const router = express.Router();

// // Set up multer for file uploads
// const storage = multer.diskStorage({
//     destination: (req, file, cb) => {
//         cb(null, 'uploads/'); // Directory for uploads
//     },
//     filename: (req, file, cb) => {
//         cb(null, Date.now() + path.extname(file.originalname)); // Append timestamp to filename
//     },
// });
// const upload = multer({ storage: storage });

// // Publish a book
// router.post('/publish', authMiddleware, upload.single('coverImage'), async (req, res) => {
//     const { title, author, story } = req.body;
//     const coverImage = req.file ? req.file.path : null; // Get the uploaded file path

//     // Validate incoming data
//     if (!title || !author || !story || !coverImage) {
//         return res.status(400).json({ message: 'All fields are required.' });
//     }

//     try {
//         const newBook = new Book({
//             title,
//             author,
//             story,
//             coverImage,
//             user: req.user.id, // Save the ID of the user who published the book
//         });

//         await newBook.save(); // Save the book to the database
//         res.status(201).json({ message: 'Book published successfully', book: newBook });
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ message: 'Server error' });
//     }
// });

// // Get all books
// router.get('/', async (req, res) => {
//     try {
//         const books = await Book.find(); // Fetch all books from the database
//         res.json(books);
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ message: 'Server error' });
//     }
// });

// // Get a single book by ID
// router.get('/:id', async (req, res) => {
//     try {
//         const book = await Book.findById(req.params.id); // Find a book by its ID
//         if (!book) return res.status(404).json({ message: 'Book not found' });
//         res.json(book);
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ message: 'Server error' });
//     }
// });

// // Get feedback for a specific book
// router.get('/:id/feedback', async (req, res) => {
//     try {
//         const feedbacks = await Feedback.find({ book: req.params.id }) // Fetch feedback for the book
//         res.json(feedbacks);
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ message: 'Server error' });
//     }
// });

// // Submit feedback for a book
// router.post('/:id/feedback', authMiddleware, async (req, res) => {
//     const { rating, feedback } = req.body;

//     // Validate incoming data
//     if (!rating || !feedback) {
//         return res.status(400).json({ message: 'Rating and feedback are required.' });
//     }

//     try {
//         const newFeedback = new Feedback({
//             book: req.params.id,
//             user: req.user.id, // Save the ID of the user who submitted the feedback
//             rating,
//             feedback,
//         });

//         await newFeedback.save(); // Save the feedback to the database
//         res.status(201).json({ message: 'Feedback submitted successfully', feedback: newFeedback });
//     } catch (error) {
//         console.error(error);
//         res.status(500).json({ message: 'Server error' });
//     }
// });

// module.exports = router;

const express = require('express');
const multer = require('multer');
const Recipe = require('../models/Recipe');
const Review = require('../models/Review');
const authMiddleware = require('../middleware/authMiddleware');
const path = require('path');

const router = express.Router();

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    },
});
const upload = multer({ storage });

// Publish a recipe
router.post('/publish', authMiddleware, upload.single('dishImage'), async (req, res) => {
    const { name, chef, instructions } = req.body;
    const dishImage = req.file ? req.file.path : null;

    if (!name || !chef || !instructions || !dishImage) {
        return res.status(400).json({ message: 'All fields are required.' });
    }

    try {
        const newRecipe = new Recipe({
            name,
            chef,
            instructions,
            dishImage,
            user: req.user.id,
        });

        await newRecipe.save();
        res.status(201).json({ message: 'Recipe published successfully', recipe: newRecipe });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get all recipes
router.get('/', async (req, res) => {
    try {
        const recipes = await Recipe.find();
        res.json(recipes);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get a single recipe by ID
router.get('/:id', async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id);
        if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
        res.json(recipe);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Get reviews for a recipe
router.get('/:id/reviews', async (req, res) => {
    try {
        const reviews = await Review.find({ recipe: req.params.id });
        res.json(reviews);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

// Submit a review for a recipe
router.post('/:id/reviews', authMiddleware, async (req, res) => {
    const { rating, comment } = req.body;

    if (!rating || !comment) {
        return res.status(400).json({ message: 'Rating and comment are required.' });
    }

    try {
        const newReview = new Review({
            recipe: req.params.id,
            user: req.user.id,
            rating,
            comment,
        });

        await newReview.save();
        res.status(201).json({ message: 'Review submitted successfully', review: newReview });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
