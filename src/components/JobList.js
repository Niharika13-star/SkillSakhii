import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import JobCard from "./JobCard";
import { collection, onSnapshot, doc, getDoc} from "firebase/firestore";
import { addDoc, collection as firebaseCollection, getDocs, query, where } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { db } from "../firebase";
import {
  FaChalkboardTeacher, FaUtensils, FaGift, FaHandsHelping,
  FaShoppingCart, FaTshirt, FaBriefcase, FaPaintBrush
} from "react-icons/fa";
import CountUp from "react-countup";

const jobIcons = {
  "Online Tutors": <FaChalkboardTeacher size={40} className="text-primary" />,
  "Cooking": <FaUtensils size={40} className="text-danger" />,
  "Weaving/Sewing": <FaTshirt size={40} className="text-warning" />,
  "Handmade products": <FaHandsHelping size={40} className="text-success" />,
  "Gift Packing": <FaGift size={40} style={{ color: '#B57EDC' }} />,
  "Sales": <FaShoppingCart size={40} className="text-info" />,
  "Designer": <FaPaintBrush size={40} style={{ color: '#FF7F50' }} />,
  "Other": <FaBriefcase size={40} className="text-secondary" />
};

const getIconForJob = (title = "") => {
  const lowerTitle = title.toLowerCase();

  if (lowerTitle.includes("tutor")) return jobIcons["Online Tutors"];
  if (lowerTitle.includes("cook")) return jobIcons["Cooking"];
  if (lowerTitle.includes("weav") || lowerTitle.includes("sew")) return jobIcons["Weaving/Sewing"];
  if (lowerTitle.includes("handmade")) return jobIcons["Handmade products"];
  if (lowerTitle.includes("gift")) return jobIcons["Gift Packing"];
  if (lowerTitle.includes("sale")) return jobIcons["Sales"];
  if (lowerTitle.includes("design")) return jobIcons["Designer"];

  return jobIcons["Other"];
};

const JobList = () => {
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [recommendedJobs, setRecommendedJobs] = useState([]);
  const jobsPerPage = 6;
  const [appliedJobs, setAppliedJobs] = useState([]);
  const navigate = useNavigate();


  const categories = [
    "All", "Online Tutors", "Cooking", "Weaving/Sewing",
    "Handmade products", "Gift Packing", "Other"
  ];

  //new added
   useEffect(() => {
    const fetchAppliedJobs = async () => {
      const auth = getAuth();
      const user = auth.currentUser;

      if (user) {
        try {
          const q = query(
            firebaseCollection(db, "applications"),
            where("userId", "==", user.uid)
          );
          const querySnapshot = await getDocs(q);
          const appliedJobIds = querySnapshot.docs.map((doc) => doc.data().jobId);
          setAppliedJobs(appliedJobIds);
        } catch (error) {
          console.error("Error fetching applied jobs:", error);
        }
      }
    };

    fetchAppliedJobs();
  }, []);


  const handleApply = async (job) => {
    const auth = getAuth();
    const user = auth.currentUser;

    if (!user) {
      navigate("/login");
      return;
    }

    if (appliedJobs.includes(job.id)) {
      return; // Prevent duplicate apply
    }

    try {
      await addDoc(firebaseCollection(db, "applications"), {
        userId: user.uid,
        jobId: job.id,
        appliedAt: new Date()
      });

      setAppliedJobs(prev => [...prev, job.id]); // Update state
      alert("Successfully applied!");
    } catch (error) {
      console.error("Error applying to job:", error);
    }
  };


  // addition of apply now button
  const categoryBackgrounds = {
    "Cooking": "url('cooking.jpg')",
    "Weaving/Sewing": "url('weaving.jpg')",
    "Handmade products": "url('handmade.jpg')",
    "Gift Packing": "url('giftPacking')",
    
    "Online Tutors": "url('onlineTutor.jpg')",
    "Designer": "url('designer.jpg')",
    "Other": "url('other.jpg')",
  };
  
  const jobBackground = categoryBackgrounds[selectedCategory] || categoryBackgrounds["Other"];

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "jobs"), (snapshot) => {
      const jobsArray = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setJobs(jobsArray);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (selectedCategory === "All") {
      setFilteredJobs(jobs);
    } else {
      const filtered = jobs.filter(job =>
        job.title?.toLowerCase().includes(selectedCategory.toLowerCase())
      );
      setFilteredJobs(filtered);
    }
    setCurrentPage(1);
  }, [selectedCategory, jobs]);

  useEffect(() => {
    const fetchUserSkills = async () => {
      const auth = getAuth();
      const user = auth.currentUser;

      if (user) {
        try {
          const userDoc = await getDoc(doc(db, "users", user.uid));
          const userData = userDoc.data();
          
          // Handle different types of skills data
          let userSkills = [];
          if (userData?.skills) {
            if (Array.isArray(userData.skills)) {
              // If skills is an array, join it into a string
              userSkills = userData.skills.join(',').toLowerCase().split(',').map(skill => skill.trim());
            } else if (typeof userData.skills === 'string') {
              // If skills is already a string, process it directly
              userSkills = userData.skills.toLowerCase().split(',').map(skill => skill.trim());
            }
          }

          const recommended = jobs.filter(job =>
            userSkills.some(skill => job.title?.toLowerCase().includes(skill))
          );

          setRecommendedJobs(recommended);
        } catch (error) {
          console.error("Error fetching user skills:", error);
          setRecommendedJobs([]);
        }
      }
    };

    fetchUserSkills();
  }, [jobs]);

  const indexOfLastJob = currentPage * jobsPerPage;
  const indexOfFirstJob = indexOfLastJob - jobsPerPage;
  const currentJobs = filteredJobs.slice(indexOfFirstJob, indexOfLastJob);
  const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);

//   return (
//     <>
//       <div
//         className="hero-section text-white py-5 my-3"
//         style={{
//           backgroundImage: "url('/hero.jpg')",
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           backgroundRepeat: "no-repeat",
//           minHeight: "85vh",
//           display: "flex",
//           justifyContent: "flex-end",
//           alignItems: "center",
//           padding: "2rem",
//         }}
//       >
//         <div
//           style={{
//             maxWidth: "700px",
//             width: "100%",
//             textAlign: "center",
//             marginLeft: "5rem",
//           }}
//         >
//           <h1
//             className="display-4 fw-bold mb-3"
//             style={{
//               textShadow: "2px 2px 4px rgba(0,0,0,0.5)",
//             }}
//           >
//             Empowering Women, <br /> One Job at a Time.
//           </h1>
//           <p
//             className="lead mb-5"
//             style={{
//               textShadow: "1px 1px 3px rgba(0,0,0,0.1)",
//               color: "black"
//             }}
//           >
//             <b>Discover your skills. Find opportunities. Shape your future.</b>
//           </p>

//           <div className="d-flex justify-content-center flex-wrap gap-4">
//             <div className="counter-box text-center">
//               <h2 className="fw-bold text-white">
//                 <CountUp end={300} duration={3} />+
//               </h2>
//               <p className="mb-0">Jobs Posted</p>
//             </div>
//             <div className="counter-box text-center">
//               <h2 className="fw-bold text-white">
//                 <CountUp end={150} duration={3} />+
//               </h2>
//               <p className="mb-0">Women Employed</p>
//             </div>
//             <div className="counter-box text-center">
//               <h2 className="fw-bold text-white">
//                 <CountUp end={100} duration={3} />+
//               </h2>
//               <p className="mb-0">Happy Employers</p>
//             </div>
//           </div>
//         </div>
//       </div>

//       <div className="container my-5 text-center">
//         <div style={{ display: "inline-block", position: "relative" }}>
//           <h2
//             style={{
//               fontSize: "2.5rem",
//               fontWeight: "700",
//               color: "#ff4885",
//               textShadow: "2px 2px 4px rgba(0,0,0,0.2)",
//               marginBottom: "1rem",
//             }}
//           >
//             Find Your Dream Job
//           </h2>
//           <span
//             style={{
//               position: "absolute",
//               width: "60%",
//               height: "4px",
//               backgroundColor: "#ff4885",
//               bottom: "0",
//               left: "20%",
//               borderRadius: "10px",
//               opacity: 0.6,
//             }}
//           ></span>
//         </div>

//         <p className="text-muted mt-3" style={{ fontSize: "1.1rem" }}>
//           Explore handpicked jobs that match your passion, skills, and goals.
//         </p>

//         <div className="d-flex justify-content-center flex-wrap gap-2 mb-4">
//           {categories.map((cat) => {
//             const className = `category-btn category-${cat.toLowerCase().replace(/\s|\//g, "-")}`;
//             return (
//               <button
//                 key={cat}
//                 className={`${className} ${selectedCategory === cat ? "selected" : ""}`}
//                 onClick={() => setSelectedCategory(cat)}
//               >
//                 {cat}
//               </button>
//             );
//           })}
//         </div>


//             {/* <div className="row">
//               {currentJobs.length > 0 ? (
//                 currentJobs.map((job) => (
//                   <JobCard key={job.id} job={job} />
//                 ))
//               ) : (
//                 <div className="text-center">
//                   <p>No jobs available under <strong>{selectedCategory}</strong>.</p>
//                 </div>
//               )}
//             </div>
//            */}

//            <div className="row">
//   {currentJobs.length > 0 ? (
//     currentJobs.map((job) => (
//       <JobCard
//         key={job.id}
//         job={job}
//         isApplied={appliedJobs.includes(job.id)}
//         onApply={() => handleApply(job)}
//       />
//     ))
//   ) : (
//     <div className="text-center">
//       <p>No jobs available under <strong>{selectedCategory}</strong>.</p>
//     </div>
//   )}
// </div>

//         {totalPages > 1 && (
//           <div className="d-flex justify-content-center align-items-center gap-3 mt-4">
//             <button
//               className="btn btn-dark"
//               onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
//               disabled={currentPage === 1}
//             >
//               ← Previous
//             </button>
//             <span>Page {currentPage} of {totalPages}</span>
//             <button
//               className="btn btn-dark"
//               onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
//               disabled={currentPage === totalPages}
//             >
//               Next →
//             </button>
//           </div>
//         )}
//       </div>
//     </>
//   );
// };

// export default JobList;


return (
    <>
      {/* Hero Section
      <div
        className="hero-section text-white py-5 my-3 d-flex align-items-center"
        style={{
          backgroundImage: "url('/hero.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          minHeight: "85vh",
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          padding: "2rem",
        }}
      > */}
        {/* <div
          style={{
            maxWidth: "700px",
            width: "100%",
            textAlign: "center",
            marginLeft: "5rem",
          }}
        > */}
          {/* <div className="container text-center text-md-start px-4 px-md-5">
         <div className="mx-auto" style={{ maxWidth: "700px" }}>
          <h1 className="display-5 fw-bold mb-3" style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}>
            Empowering Women, <br /> One Job at a Time.
          </h1>
          <p className="lead mb-5" style={{ textShadow: "1px 1px 3px rgba(0,0,0,0.1)", color: "black" }}>
            <b>Discover your skills. Find opportunities. Shape your future.</b>
          </p>
          <div className="row justify-content-center gy-3">
            <div className="col-6 col-sm-4 text-white">
              <h2 className="fw-bold"><CountUp end={300} duration={3} />+</h2>
              <p className="mb-0">Jobs Posted</p>
            </div>
            <div className="col-6 col-sm-4 text-white">
              <h2 className="fw-bold"><CountUp end={150} duration={3} />+</h2>
              <p className="mb-0">Women Employed</p>
            </div>
            <div className="col-6 col-sm-4 text-white">
              <h2 className="fw-bold"><CountUp end={100} duration={3} />+</h2>
              <p className="mb-0">Happy Employers</p>
            </div>
          </div>
        </div>
      </div>
     </div> */}

      

      {/* Job Section */}
      <div className="container my-5 text-center">
        <div style={{ display: "inline-block", position: "relative" }}>
          <h2
            style={{
              fontSize: "2.5rem",
              fontWeight: "700",
              color: "#ff4885",
              textShadow: "2px 2px 4px rgba(0,0,0,0.2)",
              marginBottom: "1rem",
            }}
          >
            Find Your Dream Job
          </h2>
          <span
            style={{
              position: "absolute",
              width: "60%",
              height: "4px",
              backgroundColor: "#ff4885",
              bottom: "0",
              left: "20%",
              borderRadius: "10px",
              opacity: 0.6,
            }}
          ></span>
        </div>

        <p className="text-muted mt-3" style={{ fontSize: "1.1rem" }}>
          Explore handpicked jobs that match your passion, skills, and goals.
        </p>

        <div className="d-flex justify-content-center flex-wrap gap-2 mb-4">
          {categories.map((cat) => {
            const className = `category-btn category-${cat.toLowerCase().replace(/\s|\//g, "-")}`;
            return (
              <button
                key={cat}
                className={`${className} ${selectedCategory === cat ? "selected" : ""}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="row">
          {currentJobs.length > 0 ? (
            currentJobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                isApplied={appliedJobs.includes(job.id)}
                onApply={() => handleApply(job)}
              />
            ))
          ) : (
            <div className="text-center">
              <p>No jobs available under <strong>{selectedCategory}</strong>.</p>
            </div>
          )}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="d-flex justify-content-center align-items-center gap-3 mt-4">
            <button
              className="btn btn-dark"
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
            >
              Previous
            </button>
            <span className="fw-bold">{currentPage} / {totalPages}</span>
            <button
              className="btn btn-dark"
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default JobList;



