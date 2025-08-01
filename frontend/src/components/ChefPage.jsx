// // WriterPage.jsx
// import React, { useState } from 'react';
// import './WriterPage.css';

// const WriterPage = () => {
//     const [image, setImage] = useState(null);
//     const [title, setTitle] = useState('');
//     const [author, setAuthor] = useState('');
//     const [story, setStory] = useState('');
//     const [file, setFile] = useState(null); // To store the selected file

//     const handleImageUpload = (event) => {
//         const file = event.target.files[0];
//         if (file) {
//             setFile(file);
//             setImage(URL.createObjectURL(file)); // Preview the uploaded image
//         }
//     };

//     const handleSubmit = async (event) => {
//         event.preventDefault();

//         const formData = new FormData();
//         formData.append('title', title);
//         formData.append('author', author);
//         formData.append('story', story);
//         formData.append('coverImage', file); // Append the image file

//         try {
//             const response = await fetch('http://localhost:5000/api/books/publish', {
//                 method: 'POST',
//                 headers: {
//                     'x-auth-token': localStorage.getItem('token'), // Pass the token for authentication
//                 },
//                 body: formData // Send the form data
//             });

//             const data = await response.json();

//             if (response.ok) {
//                 alert('image published successfully!');
//                 // Clear the form fields
//                 setTitle('');
//                 setAuthor('');
//                 setStory('');
//                 setImage(null);
//                 setFile(null);
//             } else {
//                 alert(data.message || 'Failed to publish the image');
//             }
//         } catch (error) {
//             console.error('Error publishing image', error);
//             alert('An error occurred. Please try again later.');
//         }
//     };

//     return (
//         <div className="writer-page">
//             <a href="http://localhost:3000/user-type"><button className="back-button">⬅ Back</button></a>
//             <h1 className="page-title">Publish Your Image</h1>
//             <form className="writer-form" onSubmit={handleSubmit}>
//                 <div className="upload-container">
//                     <div className="upload-image-container">
//                         {image ? (
//                             <img src={image} alt="Uploaded" className="uploaded-image" />
//                         ) : (
//                             <span>Upload Image Cover</span>
//                         )}

//                         <input
//                             type="file"
//                             className="image-upload"
//                             accept="image/*"
//                             onChange={handleImageUpload}
//                         />
//                     </div>
//                     <div className="book-details">
//                         <input
//                             type="text"
//                             className="input-box"
//                             placeholder="Recipe Name"
//                             value={title}
//                             onChange={(e) => setTitle(e.target.value)}
//                             required
//                         />
//                         <input
//                             type="text"
//                             className="input-box"
//                             placeholder="Chef name"
//                             value={author}
//                             onChange={(e) => setAuthor(e.target.value)}
//                             required
//                         />
//                     </div>
//                 </div>
//                 <div className="story-container">
//                     <textarea
//                         className="story-box"
//                         placeholder="Write your recipe here..."
//                         value={story}
//                         onChange={(e) => setStory(e.target.value)}
//                         required
//                     />
//                 </div>
//                 <button type="submit" className="submit-button">Publish image</button>
//             </form>
//         </div>
//     );
// };

// export default WriterPage;

import React, { useState } from 'react';
import './ChefPage.css';

const ChefPage = () => {
    const [imagePreview, setImagePreview] = useState(null);
    const [recipeName, setRecipeName] = useState('');
    const [chefName, setChefName] = useState('');
    const [instructions, setInstructions] = useState('');
    const [imageFile, setImageFile] = useState(null);

    const handleImageChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            setImageFile(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        const formData = new FormData();
        formData.append('name', recipeName);
        formData.append('chef', chefName);
        formData.append('instructions', instructions);
        formData.append('dishImage', imageFile);

        try {
            const response = await fetch('http://localhost:5000/api/recipes/publish', {
                method: 'POST',
                headers: {
                    'x-auth-token': localStorage.getItem('token'),
                },
                body: formData,
            });

            const data = await response.json();

            if (response.ok) {
                alert('Recipe published successfully!');
                setRecipeName('');
                setChefName('');
                setInstructions('');
                setImagePreview(null);
                setImageFile(null);
            } else {
                alert(data.message || 'Failed to publish the recipe');
            }
        } catch (error) {
            console.error('Error publishing recipe', error);
            alert('An error occurred. Please try again later.');
        }
    };

    return (
        <div className="chef-page">
            <a href="http://localhost:3000/user-type"><button className="back-button">⬅ Back</button></a>
            <h1 className="page-title">Publish Your Recipe</h1>
            <form className="chef-form" onSubmit={handleSubmit}>
                <div className="upload-container">
                    <div className="upload-image-container">
                        {imagePreview ? (
                            <img src={imagePreview} alt="Preview" className="uploaded-image" />
                        ) : (
                            <span>Upload Dish Image</span>
                        )}
                        <input
                            type="file"
                            className="image-upload"
                            accept="image/*"
                            onChange={handleImageChange}
                        />
                    </div>
                    <div className="recipe-details">
                        <input
                            type="text"
                            className="input-box"
                            placeholder="Recipe Name"
                            value={recipeName}
                            onChange={(e) => setRecipeName(e.target.value)}
                            required
                        />
                        <input
                            type="text"
                            className="input-box"
                            placeholder="Chef Name"
                            value={chefName}
                            onChange={(e) => setChefName(e.target.value)}
                            required
                        />
                    </div>
                </div>
                <div className="instructions-container">
                    <textarea
                        className="instructions-box"
                        placeholder="Write your recipe instructions here..."
                        value={instructions}
                        onChange={(e) => setInstructions(e.target.value)}
                        required
                    />
                </div>
                <button type="submit" className="submit-button">Publish Recipe</button>
            </form>
        </div>
    );
};

export default ChefPage;





