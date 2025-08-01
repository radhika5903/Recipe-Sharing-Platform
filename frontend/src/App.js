
// import React from 'react';
// import Signup from './components/Signup'; 
// import Login from './components/Login'; 
// import UserTypeSelection from './components/UserTypeSelection'; 
// import WriterPage from './components/ChefPage';
// import ReaderSection from './components/RecipeGallery';
// import BookContent from './components/RecipeContent';
// import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Signup />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/user-type" element={<UserTypeSelection />} /> {/* New route */}
//         {/* Add routes for Reader and Writer if needed */}
//         <Route path="/writer" element={<WriterPage />} />
//         <Route path="/reader" element={<ReaderSection />} />
//                 <Route path="/book/:bookId" element={<BookContent />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;


import React from 'react';
import Signup from './components/Signup';
import Login from './components/Login';
import UserTypeSelection from './components/UserTypeSelection';
import ChefPage from './components/ChefPage';
import RecipeGallery from './components/RecipeGallery';
import RecipeContent from './components/RecipeContent';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';




function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/user-type" element={<UserTypeSelection />} /> {/* New route */}
        {/* Updated routes for Recipe sharing platform */}
        <Route path="/chef" element={<ChefPage />} />
        <Route path="/recipes" element={<RecipeGallery />} />
        <Route path="/recipe/:recipeId" element={<RecipeContent />} />
      </Routes>
    </Router>
  );
}

export default App;



