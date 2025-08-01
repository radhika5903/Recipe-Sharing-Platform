

// import React, { useEffect, useState } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import './BookContent.css';

// function BookContent() {
//     const { bookId } = useParams();
//     const navigate = useNavigate();
//     const [book, setBook] = useState(null);
//     const [rating, setRating] = useState(0);
//     const [showFeedbackBox, setShowFeedbackBox] = useState(false);
//     const [feedback, setFeedback] = useState('');
//     const [feedbackList, setFeedbackList] = useState([]); // State to manage feedback list
//     const [showFeedbackList, setShowFeedbackList] = useState(false); // State to control feedback list visibility

//     useEffect(() => {
//         const fetchBook = async () => {
//             try {
//                 const res = await fetch(`http://localhost:5000/api/books/${bookId}`);
//                 const data = await res.json();
//                 setBook(data);
//                 // Fetch feedback for the book
//                 const feedbackRes = await fetch(`http://localhost:5000/api/books/${bookId}/feedback`, {
//                     headers: {
//                         'x-auth-token': localStorage.getItem('token'), // Include token for authorization
//                     },
//                 });
//                 const feedbackData = await feedbackRes.json();
//                 setFeedbackList(feedbackData);
//             } catch (error) {
//                 console.error("Error fetching book:", error);
//             }
//         };

//         fetchBook();
//     }, [bookId]);

//     const handleFeedbackButtonClick = () => {
//         setShowFeedbackBox(!showFeedbackBox);
//     };

//     const handleSubmitFeedback = async () => {
//         try {
//             const response = await fetch(`http://localhost:5000/api/books/${bookId}/feedback`, {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                     'x-auth-token': localStorage.getItem('token'),
//                 },
//                 body: JSON.stringify({ rating, feedback }),
//             });
//             if (response.ok) {
//                 alert("Feedback submitted successfully!");
//                 setFeedback('');
//                 setShowFeedbackBox(false);
//                 setRating(0);
//                 // Fetch updated feedback list
//                 const feedbackRes = await fetch(`http://localhost:5000/api/books/${bookId}/feedback`, {
//                     headers: {
//                         'x-auth-token': localStorage.getItem('token'),
//                     },
//                 });
//                 const feedbackData = await feedbackRes.json();
//                 setFeedbackList(feedbackData);
//             } else {
//                 alert("Error submitting feedback.");
//             }
//         } catch (error) {
//             console.error("Error submitting feedback:", error);
//             alert("Error submitting feedback.");
//         }
//     };

//     const handleStarClick = (value) => {
//         setRating(value);
//     };

//     const handleSeeFeedbackClick = () => {
//         setShowFeedbackList(!showFeedbackList);
//     };

//     if (!book) {
//         return <p>Loading book content...</p>;
//     }

//     return (
//         <div className="book-content">
//             <h1>{book.title || book.name}</h1>
//             <h3>by {book.author}</h3>
//             <p>{book.story || book.content}</p>
//             <div className="star-rating">
//                 {[1, 2, 3, 4, 5].map((star) => (
//                     <span
//                         key={star}
//                         className={`star ${star <= rating ? 'filled' : ''}`}
//                         onClick={() => handleStarClick(star)}
//                     >
//                         &#9733;
//                     </span>
//                 ))}
//                 <p>{rating}/5</p>
//             </div>

//             <button className="feedback-button" onClick={handleFeedbackButtonClick}>
//                 Feedback
//             </button>
//             {showFeedbackBox && (
//                 <div className="feedback-box">
//                     <textarea
//                         value={feedback}
//                         onChange={(e) => setFeedback(e.target.value)}
//                         placeholder="Write your feedback here..."
//                     />
//                     <button className="submit-feedback-button" onClick={handleSubmitFeedback}>
//                         Submit
//                     </button>
//                 </div>
//             )}

//             <button className="see-feedback-button" onClick={handleSeeFeedbackClick}>
//                 See Feedback
//             </button>
//             {showFeedbackList && (
//                 <div className="feedback-list">
//                     <h4>Feedback:</h4>
//                     {feedbackList.length > 0 ? (
//                         feedbackList.map((item) => (
//                             <div key={item._id} className=" feedback-item">
//                                 <p><strong>{item.user.username}</strong>: {item.feedback} (Rating: {item.rating}/5)</p>
//                             </div>
//                         ))
//                     ) : (
//                         <p>No feedback available for this book.</p>
//                     )}
//                 </div>
//             )}

//             <button className="back-button" onClick={() => navigate(-1)}>
//                 Back
//             </button>
//         </div>
//     );
// }

// export default BookContent;


import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './RecipeContent.css';

function RecipeContent() {
    const { recipeId } = useParams();
    const navigate = useNavigate();
    const [recipe, setRecipe] = useState(null);
    const [rating, setRating] = useState(0);
    const [showReviewBox, setShowReviewBox] = useState(false);
    const [comment, setComment] = useState('');
    const [reviewList, setReviewList] = useState([]);
    const [showReviewList, setShowReviewList] = useState(false);

    useEffect(() => {
        const fetchRecipe = async () => {
            try {
                const res = await fetch(`http://localhost:5000/api/recipes/${recipeId}`);
                const data = await res.json();
                setRecipe(data);
                const reviewsRes = await fetch(`http://localhost:5000/api/recipes/${recipeId}/reviews`, {
                    headers: { 'x-auth-token': localStorage.getItem('token') }
                });
                const reviewsData = await reviewsRes.json();
                setReviewList(reviewsData);
            } catch (error) {
                console.error("Error fetching recipe:", error);
            }
        };

        fetchRecipe();
    }, [recipeId]);

    const toggleReviewBox = () => setShowReviewBox(!showReviewBox);

    const handleSubmitReview = async () => {
        try {
            const response = await fetch(`http://localhost:5000/api/recipes/${recipeId}/reviews`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-auth-token': localStorage.getItem('token'),
                },
                body: JSON.stringify({ rating, comment }),
            });
            if (response.ok) {
                alert("Review submitted successfully!");
                setComment('');
                setShowReviewBox(false);
                setRating(0);
                const reviewsRes = await fetch(`http://localhost:5000/api/recipes/${recipeId}/reviews`, {
                    headers: { 'x-auth-token': localStorage.getItem('token') }
                });
                const reviewsData = await reviewsRes.json();
                setReviewList(reviewsData);
            } else {
                alert("Error submitting review.");
            }
        } catch (error) {
            console.error("Error submitting review:", error);
            alert("Error submitting review.");
        }
    };

    const handleStarClick = (value) => setRating(value);
    const toggleReviewList = () => setShowReviewList(!showReviewList);

    if (!recipe) return <p>Loading recipe content...</p>;

    return (
        <div className="recipe-content">
            <h1>{recipe.name}</h1>
            <h3>by {recipe.chef}</h3>
            <p>{recipe.instructions}</p>
            <div className="star-rating">
                {[1, 2, 3, 4, 5].map(star => (
                    <span
                        key={star}
                        className={`star ${star <= rating ? 'filled' : ''}`}
                        onClick={() => handleStarClick(star)}
                    >
                        &#9733;
                    </span>
                ))}
                <p>{rating}/5</p>
            </div>

            <button className="review-button" onClick={toggleReviewBox}>Review</button>
            {showReviewBox && (
                <div className="review-box">
                    <textarea
                        value={comment}
                        onChange={e => setComment(e.target.value)}
                        placeholder="Write your review here..."
                    />
                    <button className="submit-review-button" onClick={handleSubmitReview}>Submit</button>
                </div>
            )}

            <button className="see-review-button" onClick={toggleReviewList}>See Reviews</button>
            {showReviewList && (
                <div className="review-list">
                    <h4>Reviews:</h4>
                    {reviewList.length > 0 ? (
                        reviewList.map(item => (
                            <div key={item._id} className="review-item">
                                <p><strong>{item.user.username}</strong>: {item.comment} (Rating: {item.rating}/5)</p>
                            </div>
                        ))
                    ) : (
                        <p>No reviews available for this recipe.</p>
                    )}
                </div>
            )}

            <button className="back-button" onClick={() => navigate(-1)}>Back</button>
        </div>
    );
}

export default RecipeContent;
