// import React from 'react'

// export default function Navbar(props) {
//   return (
//     <div>
//         <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
//             <div className="container-fluid">
//                 <a className="navbar-brand" href="/">{props.title}</a>
//                 <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
//                 <span className="navbar-toggler-icon"></span>
//                 </button>
//                 <div className="collapse navbar-collapse" id="navbarSupportedContent">
//                 <ul className="navbar-nav me-auto mb-2 mb-lg-0">
//                     <li className="nav-item">
//                     <a className="nav-link active" aria-current="page" href="/">Home</a>
//                     </li>
//                     <li className="nav-item">
//                     <a className="nav-link" href="/">Add Jobs</a>
//                     </li>
//                     <li className="nav-item">
//                     <a className="nav-link" href="/">About</a>
//                     </li>
//                     <li className="nav-item">
//                     <a className="nav-link" href="/">Contact Us</a>
//                     </li>
//                 </ul>
//                 <form className="" role="search">
//                     <ul className="navbar-nav me-auto mb-2 mb-lg-0">
//                         <li className="nav-item">
//                         <a className="nav-link" href="/">Sign Up</a>
//                         </li>
//                         <li className="nav-item">
//                         <a className="nav-link" href="/">Login</a>
//                         </li>
//                         {/* <button className="btn btn-outline-primary mx-2" type="submit">Login</button>
//                         <button className="btn btn-outline-primary" type="submit">Sign in</button>
//                          */}
//                     </ul>
//                 </form>
//                 </div>
//             </div>
//         </nav>
//     </div>
//   )
// }

// import React from "react";
// import { Link } from "react-router-dom";

// export default function Navbar(props) {
//   return (
//     <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
//       <div className="container-fluid">
//         <Link className="navbar-brand" to="/">{props.title}</Link>
//         <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent">
//           <span className="navbar-toggler-icon"></span>
//         </button>

//         <div className="collapse navbar-collapse" id="navbarSupportedContent">
//           <ul className="navbar-nav me-auto mb-2 mb-lg-0">
//             <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
//             <li className="nav-item"><Link className="nav-link" to="/add-jobs">Add Jobs</Link></li>
//             <li className="nav-item"><Link className="nav-link" to="/about">About</Link></li>
//             <li className="nav-item"><Link className="nav-link" to="/contact">Contact Us</Link></li>
//           </ul>
//           <ul className="navbar-nav mb-2 mb-lg-0">
//             <li className="nav-item"><Link className="nav-link" to="/signup">Sign Up</Link></li>
//             <li className="nav-item"><Link className="nav-link" to="/login">Login</Link></li>
//           </ul>
//         </div>
//       </div>
//     </nav>
//   );
// }




// import React from "react";
// import { Link } from "react-router-dom";
// import "./Navbar.css"; // Import custom CSS

// export default function Navbar(props) {
//   return (
//     <nav className="navbar navbar-expand-lg navbar-dark custom-navbar shadow-sm">
//       <div className="container-fluid">
//         <Link className="navbar-brand fw-bold fs-4" to="/">{props.title}</Link>
//         <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent">
//           <span className="navbar-toggler-icon"></span>
//         </button>

//         <div className="collapse navbar-collapse" id="navbarSupportedContent">
//           <ul className="navbar-nav me-auto mb-2 mb-lg-0">
//             <li className="nav-item"><Link className="nav-link custom-link" to="/">Home</Link></li>
//             <li className="nav-item"><Link className="nav-link custom-link" to="/add-jobs">Add Jobs</Link></li>
//             <li className="nav-item"><Link className="nav-link custom-link" to="/about">About</Link></li>
//             <li className="nav-item"><Link className="nav-link custom-link" to="/contact">Contact Us</Link></li>
//             <li className="nav-item"><Link className="nav-link custom-link" to="/recommended">Top jobs for You</Link></li>
//           </ul>
//           <ul className="navbar-nav mb-2 mb-lg-0">
//             <li className="nav-item"><Link className="nav-link custom-link" to="/signup">Sign Up</Link></li>
//             <li className="nav-item"><Link className="nav-link custom-link" to="/login">Login</Link></li>
//           </ul>
//         </div>
//       </div>
//     </nav>
//   );
// }



//main code
// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import { auth } from "../firebase"; // Make sure you have firebase properly connected
// import { onAuthStateChanged, signOut } from "firebase/auth";
// import { FaUserCircle } from "react-icons/fa";
// import "./Navbar.css"; // Your custom CSS

// export default function Navbar(props) {
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
//       setUser(currentUser);
//     });

//     return () => unsubscribe();
//   }, []);

//   const handleLogout = async () => {
//     try {
//       await signOut(auth);
//       console.log("User logged out");
//     } catch (error) {
//       console.error("Logout Error:", error);
//     }
//   };

//   return (
//     <nav className="navbar navbar-expand-lg navbar-dark custom-navbar shadow-sm sticky-navbar">
//       <div className="container-fluid">
//         <Link className="navbar-brand fw-bold fs-4" to="/">{props.title}</Link>
//         <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent">
//           <span className="navbar-toggler-icon"></span>
//         </button>

//         <div className="collapse navbar-collapse" id="navbarSupportedContent">
//           <ul className="navbar-nav me-auto mb-2 mb-lg-0">
//             <li className="nav-item"><Link className="nav-link custom-link" to="/">Home</Link></li>
//             <li className="nav-item"><Link className="nav-link custom-link" to="/add-jobs">Add Jobs</Link></li>
//             <li className="nav-item"><Link className="nav-link custom-link" to="/about">About</Link></li>
//             <li className="nav-item"><Link className="nav-link custom-link" to="/contact">Contact Us</Link></li>
//             <li className="nav-item"><Link className="nav-link custom-link" to="/recommended">Top jobs for You</Link></li>
//           </ul>

//           <ul className="navbar-nav mb-2 mb-lg-0">
//             {user ? (
//               <>
//                 <li className="nav-item d-flex align-items-center">
//                   <FaUserCircle size={24} style={{ marginRight: "8px", color: "#fff" }} />
//                   <span className="nav-link custom-link">{user.email}</span>
//                 </li>
//                 <li className="nav-item">
//                   <button onClick={handleLogout} className="btn btn-outline-light btn-sm ms-2">
//                     Logout
//                   </button>
//                 </li>
//               </>
//             ) : (
//               <>
//                 <li className="nav-item"><Link className="nav-link custom-link" to="/signup">Sign Up</Link></li>
//                 <li className="nav-item"><Link className="nav-link custom-link" to="/login">Login</Link></li>
//               </>
//             )}
//           </ul>
//         </div>
//       </div>
//     </nav>
//   );
// }


import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { auth } from "../firebase"; 
import { onAuthStateChanged, signOut } from "firebase/auth";
import { FaUserCircle } from "react-icons/fa";
import { Dropdown } from 'react-bootstrap'; 
import "./Navbar.css"; 

export default function Navbar(props) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      console.log("User logged out");
    } catch (error) {
      console.error("Logout Error:", error);
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark custom-navbar shadow-sm sticky-navbar">
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold fs-4" to="/">{props.title}</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item"><Link className="nav-link custom-link" to="/">Home</Link></li>
            <li className="nav-item"><Link className="nav-link custom-link" to="/add-jobs">Add Jobs</Link></li>
            <li className="nav-item"><Link className="nav-link custom-link" to="/about">About</Link></li>
            <li className="nav-item"><Link className="nav-link custom-link" to="/contact">Contact Us</Link></li>
            <li className="nav-item"><Link className="nav-link custom-link" to="/recommended">Top jobs for You</Link></li>
          </ul>

          <ul className="navbar-nav mb-2 mb-lg-0">
            {user ? (
              <>
                {/* <li className="nav-item d-flex align-items-center">
                  <FaUserCircle size={24} style={{ marginRight: "8px", color: "#fff" }} />
                  <span className="nav-link custom-link">{user.email}</span>
                </li> */}
                <li className="nav-item">
                  <Dropdown>
                    <Dropdown.Toggle variant="light" id="dropdown-basic">
                      <FaUserCircle size={24} style={{ marginRight: "8px", color: "#000" }} />
                      {user.email}
                    </Dropdown.Toggle>
                    <Dropdown.Menu>
                      <Dropdown.Item as={Link} to="/my-applications">
                        My Applications
                      </Dropdown.Item>
                      <Dropdown.Item onClick={handleLogout}>Logout</Dropdown.Item>
                    </Dropdown.Menu>
                  </Dropdown>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item"><Link className="nav-link custom-link" to="/signup">Sign Up</Link></li>
                <li className="nav-item"><Link className="nav-link custom-link" to="/login">Login</Link></li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

