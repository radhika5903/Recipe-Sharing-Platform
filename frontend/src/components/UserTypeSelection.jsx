
// import React from 'react';
// import { useNavigate } from 'react-router-dom';

// import './UserTypeSelection.css';  // Make sure to import the CSS file




// function UserTypeSelection() {
//   const navigate = useNavigate();

//   const handleReaderClick = () => {
//     navigate('/reader');
//   };

//   const handleWriterClick = () => {
//     navigate('/writer');
//   };

//   return (
//     <div className="user-type-selection">
      
//       <div className="button-container">
//         <button className="user-type-button" onClick={handleReaderClick}>User</button>
//         <button className="user-type-button" onClick={handleWriterClick}>Chef</button>
//       </div>
//     </div>
//   );
// }

// export default UserTypeSelection;

// src/components/UserTypeSelection.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './UserTypeSelection.css'; // If you have styling

function UserTypeSelection() {
  const navigate = useNavigate();

  return (
    <div className="user-type-selection">
      <button onClick={() => navigate('/chef')} className="chef-btn">
        Chef
      </button>
      <button onClick={() => navigate('/recipes')} className="user-btn">
        User
      </button>
    </div>
  );
}

export default UserTypeSelection;
