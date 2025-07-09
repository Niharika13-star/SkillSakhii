// import React, { useEffect, useState } from 'react';
// import { db, auth } from '../firebase';
// import { collection, query, where, getDocs, doc, getDoc } from 'firebase/firestore';
// import { onAuthStateChanged } from 'firebase/auth';
// import { FaChalkboardTeacher, FaUtensils, FaGift, FaHandsHelping, FaShoppingCart, FaTshirt, FaBriefcase } from 'react-icons/fa';

// const jobIcons = {
//   "Online Tutors": <FaChalkboardTeacher size={40} className="text-primary" />,
//   "Cooking": <FaUtensils size={40} className="text-danger" />,
//   "Weaving/Sewing": <FaTshirt size={40} className="text-warning" />,
//   "Handmade products": <FaHandsHelping size={40} className="text-success" />,
//   "Gift Packing": <FaGift size={40} className="text-pink" />,
//   "Sales": <FaShoppingCart size={40} className="text-info" />,
//   "Other": <FaBriefcase size={40} className="text-secondary" />
// };

// const getIconForJob = (title = "") => {
//   const lowerTitle = title.toLowerCase();
//   if (lowerTitle.includes("tutor")) return jobIcons["Online Tutors"];
//   if (lowerTitle.includes("cook")) return jobIcons["Cooking"];
//   if (lowerTitle.includes("weav") || lowerTitle.includes("sew")) return jobIcons["Weaving/Sewing"];
//   if (lowerTitle.includes("handmade")) return jobIcons["Handmade products"];
//   if (lowerTitle.includes("gift")) return jobIcons["Gift Packing"];
//   if (lowerTitle.includes("sale")) return jobIcons["Sales"];
//   return jobIcons["Other"];
// };

// const RecommendedJobs = () => {
//   const [recommendedJobs, setRecommendedJobs] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [userSkills, setUserSkills] = useState([]);

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, async (user) => {
//       if (user) {
//         try {
//           const userDoc = await getDoc(doc(db, 'users', user.uid));
//           if (userDoc.exists()) {
//             const userData = userDoc.data();
//             setUserSkills(userData.skills || []);
//           }
//         } catch (error) {
//           console.error("Error fetching user data:", error);
//         }
//       }
//       setLoading(false);
//     });

//     return () => unsubscribe();
//   }, []);

//   useEffect(() => {
//     const fetchRecommendedJobs = async () => {
//       if (userSkills.length > 0) {
//         try {
//           const jobsRef = collection(db, 'jobs');
//           const q = query(jobsRef, where('category', 'in', userSkills));
//           const querySnapshot = await getDocs(q);
          
//           const jobs = querySnapshot.docs.map(doc => ({
//             id: doc.id,
//             ...doc.data()
//           }));
          
//           setRecommendedJobs(jobs);
//         } catch (error) {
//           console.error("Error fetching recommended jobs:", error);
//         }
//       }
//     };

//     fetchRecommendedJobs();
//   }, [userSkills]);

//   if (loading) {
//     return (
//       <div className="d-flex justify-content-center align-items-center" style={{ height: '80vh' }}>
//         <div className="spinner-border text-primary" role="status">
//           <span className="visually-hidden">Loading...</span>
//         </div>
//       </div>
//     );
//   }

//   if (!auth.currentUser) {
//     return (
//       <div className="container mt-5 text-center">
//         <h3>Please login to see job recommendations</h3>
//       </div>
//     );
//   }

//   return (
//     <div className="container my-5">
//       <h2 className="text-center mb-4">Recommended Jobs Based on Your Skills</h2>
      
//       {userSkills.length === 0 ? (
//         <div className="alert alert-info text-center">
//           Please update your profile with skills to get personalized job recommendations.
//         </div>
//       ) : (
//         <div className="row">
//           {recommendedJobs.map((job) => (
//             <div className="col-md-6 col-lg-4 mb-4" key={job.id}>
//               <div className="card h-100 shadow-sm job-card">
//                 <div className="card-body d-flex flex-column align-items-center">
//                   <div className="mb-3">{getIconForJob(job.title)}</div>
//                   <h5 className="card-title text-center">{job.title}</h5>
//                   <p className="card-text text-muted text-center" style={{ fontSize: '0.9rem' }}>
//                     Join our team as a <strong>{job.title}</strong> at {job.company} and work in {job.location}.
//                   </p>
//                   <ul className="list-group list-group-flush mb-3 w-100">
//                     <li className="list-group-item"><strong>Company:</strong> {job.company}</li>
//                     <li className="list-group-item"><strong>Location:</strong> {job.location}</li>
//                     <li className="list-group-item"><strong>Salary:</strong> ₹{job.salary || "N/A"}</li>
//                   </ul>
//                   <button className="btn gradient-btn mt-auto">Apply Now</button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default RecommendedJobs;

// import React, { useEffect, useState } from 'react';
// import { db, auth } from '../firebase';
// import { collection, getDocs, doc, getDoc} from 'firebase/firestore';
// import { onAuthStateChanged } from 'firebase/auth';
// import { FaChalkboardTeacher, FaUtensils, FaGift, FaHandsHelping, FaShoppingCart, FaTshirt, FaBriefcase } from 'react-icons/fa';

// const jobIcons = {
//   "Online Tutors": <FaChalkboardTeacher size={40} className="text-primary" />,
//   "Cooking": <FaUtensils size={40} className="text-danger" />,
//   "Weaving/Sewing": <FaTshirt size={40} className="text-warning" />,
//   "Handmade products": <FaHandsHelping size={40} className="text-success" />,
//   "Gift Packing": <FaGift size={40} className="text-pink" />,
//   "Sales": <FaShoppingCart size={40} className="text-info" />,
//   "Other": <FaBriefcase size={40} className="text-secondary" />
// };

// const getIconForJob = (title = "") => {
//   const lowerTitle = title.toLowerCase();
//   if (lowerTitle.includes("tutor")) return jobIcons["Online Tutors"];
//   if (lowerTitle.includes("cook")) return jobIcons["Cooking"];
//   if (lowerTitle.includes("weav") || lowerTitle.includes("sew")) return jobIcons["Weaving/Sewing"];
//   if (lowerTitle.includes("handmade")) return jobIcons["Handmade products"];
//   if (lowerTitle.includes("gift")) return jobIcons["Gift Packing"];
//   if (lowerTitle.includes("sale")) return jobIcons["Sales"];
//   return jobIcons["Other"];
// };

// const RecommendedJobs = () => {
//   const [recommendedJobs, setRecommendedJobs] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [userSkills, setUserSkills] = useState([]);

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, async (user) => {
//       if (user) {
//         try {
//           const userDoc = await getDoc(doc(db, 'users', user.uid));
//           if (userDoc.exists()) {
//             const userData = userDoc.data();
//             setUserSkills(userData.skills || []);
//           }
//         } catch (error) {
//           console.error("Error fetching user data:", error);
//         }
//       }
//       setLoading(false);
//     });

//     return () => unsubscribe();
//   }, []);

//   useEffect(() => {
//     const fetchRecommendedJobs = async () => {
//       if (userSkills.length > 0) {
//         try {
//           const jobsRef = collection(db, 'jobs');
//           const querySnapshot = await getDocs(jobsRef);
          
//           const allJobs = querySnapshot.docs.map(doc => ({
//             id: doc.id,
//             ...doc.data()
//           }));

//           // Now manually filter jobs where the category matches any of the user's skills
//           const matchedJobs = allJobs.filter(job => 
//             userSkills.some(skill => 
//               job.category?.toLowerCase().includes(skill.toLowerCase())
//             )
//           );

//           setRecommendedJobs(matchedJobs);
//         } catch (error) {
//           console.error("Error fetching recommended jobs:", error);
//         }
//       }
//     };

//     fetchRecommendedJobs();
//   }, [userSkills]);

//   if (loading) {
//     return (
//       <div className="d-flex justify-content-center align-items-center" style={{ height: '80vh' }}>
//         <div className="spinner-border text-primary" role="status">
//           <span className="visually-hidden">Loading...</span>
//         </div>
//       </div>
//     );
//   }

//   if (!auth.currentUser) {
//     return (
//       <div className="container mt-5 text-center">
//         <h3>Please login to see job recommendations</h3>
//       </div>
//     );
//   }

//   return (
//     <div className="container my-5">
//       <h2 className="text-center mb-4">Recommended Jobs Based on Your Skills</h2>
      
//       {userSkills.length === 0 ? (
//         <div className="alert alert-info text-center">
//           Please update your profile with skills to get personalized job recommendations.
//         </div>
//       ) : (
//         <div className="row">
//           {recommendedJobs.map((job) => (
//             <div className="col-md-6 col-lg-4 mb-4" key={job.id}>
//               <div className="card h-100 shadow-sm job-card">
//                 <div className="card-body d-flex flex-column align-items-center">
//                   <div className="mb-3">{getIconForJob(job.title)}</div>
//                   <h5 className="card-title text-center">{job.title}</h5>
//                   <p className="card-text text-muted text-center" style={{ fontSize: '0.9rem' }}>
//                     Join our team as a <strong>{job.title}</strong> at {job.company} and work in {job.location}.
//                   </p>
//                   <ul className="list-group list-group-flush mb-3 w-100">
//                     <li className="list-group-item"><strong>Company:</strong> {job.company}</li>
//                     <li className="list-group-item"><strong>Location:</strong> {job.location}</li>
//                     <li className="list-group-item"><strong>Salary:</strong> ₹{job.salary || "N/A"}</li>
//                   </ul>
//                   <button className="btn gradient-btn mt-auto">Apply Now</button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default RecommendedJobs;

//actual code:

// import React, { useEffect, useState } from 'react';
// import { db, auth } from '../firebase';
// import { collection, query, where, getDocs, doc, getDoc } from 'firebase/firestore';
// import { onAuthStateChanged } from 'firebase/auth';
// import { FaChalkboardTeacher, FaUtensils, FaGift, FaHandsHelping, FaShoppingCart, FaTshirt, FaBriefcase } from 'react-icons/fa';

// const jobIcons = {
//   "Online Tutors": <FaChalkboardTeacher size={40} className="text-primary" />,
//   "Cooking": <FaUtensils size={40} className="text-danger" />,
//   "Weaving/Sewing": <FaTshirt size={40} className="text-warning" />,
//   "Handmade products": <FaHandsHelping size={40} className="text-success" />,
//   "Gift Packing": <FaGift size={40} className="text-pink" />,
//   "Sales": <FaShoppingCart size={40} className="text-info" />,
//   "Other": <FaBriefcase size={40} className="text-secondary" />
// };

// const getIconForJob = (title = "") => {
//   const lowerTitle = title.toLowerCase();
//   if (lowerTitle.includes("tutor")) return jobIcons["Online Tutors"];
//   if (lowerTitle.includes("cook")) return jobIcons["Cooking"];
//   if (lowerTitle.includes("weav") || lowerTitle.includes("sew")) return jobIcons["Weaving/Sewing"];
//   if (lowerTitle.includes("handmade")) return jobIcons["Handmade products"];
//   if (lowerTitle.includes("gift")) return jobIcons["Gift Packing"];
//   if (lowerTitle.includes("sale")) return jobIcons["Sales"];
//   return jobIcons["Other"];
// };

// const RecommendedJobs = () => {
//   const [recommendedJobs, setRecommendedJobs] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [userSkills, setUserSkills] = useState([]);

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, async (user) => {
//       if (user) {
//         try {
//           const userDoc = await getDoc(doc(db, 'users', user.uid));
//           if (userDoc.exists()) {
//             const userData = userDoc.data();
//             setUserSkills(userData.skills || []); // Make sure skills field is correct
//           }
//         } catch (error) {
//           console.error("Error fetching user data:", error);
//         }
//       }
//       setLoading(false);
//     });

//     return () => unsubscribe();
//   }, []);

//   useEffect(() => {
//     const fetchRecommendedJobs = async () => {
//       if (userSkills.length > 0) {
//         try {
//           const jobsRef = collection(db, 'jobs');
          
//           // Query jobs where the 'skills' array matches the user's skills
//           const jobsQuery = query(
//             jobsRef,
//             where('skills', 'array-contains-any', userSkills) // This will match any skill from the user's profile
//           );
          
//           const querySnapshot = await getDocs(jobsQuery);
          
//           const jobs = querySnapshot.docs.map(doc => ({
//             id: doc.id,
//             ...doc.data()
//           }));

//           setRecommendedJobs(jobs);
//         } catch (error) {
//           console.error("Error fetching recommended jobs:", error);
//         }
//       }
//     };

//     fetchRecommendedJobs();
//   }, [userSkills]);

//   if (loading) {
//     return (
//       <div className="d-flex justify-content-center align-items-center" style={{ height: '80vh' }}>
//         <div className="spinner-border text-primary" role="status">
//           <span className="visually-hidden">Loading...</span>
//         </div>
//       </div>
//     );
//   }

//   if (!auth.currentUser) {
//     return (
//       <div className="container mt-5 text-center">
//         <h3>Please login to see job recommendations</h3>
//       </div>
//     );
//   }

//   return (
//     <div className="container my-5">
//       <h2 className="text-center mb-4">Recommended Jobs Based on Your Skills</h2>

//       {userSkills.length === 0 ? (
//         <div className="alert alert-info text-center">
//           Please update your profile with skills to get personalized job recommendations.
//         </div>
//       ) : (
//         <div className="row">
//           {recommendedJobs.map((job) => (
//             <div className="col-md-6 col-lg-4 mb-4" key={job.id}>
//               <div className="card h-100 shadow-sm job-card">
//                 <div className="card-body d-flex flex-column align-items-center">
//                   <div className="mb-3">{getIconForJob(job.title)}</div>
//                   <h5 className="card-title text-center">{job.title}</h5>
//                   <p className="card-text text-muted text-center" style={{ fontSize: '0.9rem' }}>
//                     Join our team as a <strong>{job.title}</strong> at {job.company} and work in {job.location}.
//                   </p>
//                   <ul className="list-group list-group-flush mb-3 w-100">
//                     <li className="list-group-item"><strong>Company:</strong> {job.company}</li>
//                     <li className="list-group-item"><strong>Location:</strong> {job.location}</li>
//                     <li className="list-group-item"><strong>Salary:</strong> ₹{job.salary || "N/A"}</li>
//                   </ul>
//                   <button className="btn gradient-btn mt-auto">Apply Now</button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default RecommendedJobs;


import React, { useEffect, useState } from 'react';
import { db, auth } from '../firebase';
import { collection, query, where, getDocs, doc, getDoc } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import JobCard from './JobCard'; 

const RecommendedJobs = () => {
  const [recommendedJobs, setRecommendedJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecommendedJobs = async () => {
      onAuthStateChanged(auth, async (user) => {
        if (user) {
          try {
            const userRef = doc(db, 'users', user.uid);
            const userSnap = await getDoc(userRef);

            if (userSnap.exists()) {
              const userData = userSnap.data();
              const userSkills = userData.skills || [];

              const jobsRef = collection(db, 'jobs');

              const jobPromises = userSkills.map(async (skill) => {
                const q = query(jobsRef, where('title', '==', skill));
                const snapshot = await getDocs(q);
                return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
              });

              const jobsResults = await Promise.all(jobPromises);
              const allJobs = jobsResults.flat();
              setRecommendedJobs(allJobs);
            }
          } catch (error) {
            console.error('Error fetching recommended jobs:', error);
          } finally {
            setLoading(false);
          }
        }
      });
    };

    fetchRecommendedJobs();
  }, []);

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Recommended for You</h2>

      {loading ? (
        <p className="text-center">Loading...</p>
      ) : recommendedJobs.length > 0 ? (
        <div className="row justify-content-center">
          {recommendedJobs.map((job) => (
            <div className="mb-4" key={job.id}>
              <JobCard job={job} />
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center">No jobs matched your skills yet.</p>
      )}
    </div>
  );
};

export default RecommendedJobs;
