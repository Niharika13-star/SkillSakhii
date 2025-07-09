// // src/components/JobCard.js
// import React from "react";
// import { Link } from "react-router-dom";
// import {
//   FaChalkboardTeacher, FaUtensils, FaGift, FaHandsHelping,
//   FaShoppingCart, FaTshirt, FaBriefcase, FaPaintBrush
// } from "react-icons/fa";

// const jobIcons = {
//   "Online Tutors": <FaChalkboardTeacher size={40} className="text-primary" />,
//   "Cooking": <FaUtensils size={40} className="text-danger" />,
//   "Weaving/Sewing": <FaTshirt size={40} className="text-warning" />,
//   "Handmade products": <FaHandsHelping size={40} className="text-success" />,
//   "Gift Packing": <FaGift size={40} style={{ color: '#B57EDC' }} />,
//   "Sales": <FaShoppingCart size={40} className="text-info" />,
//   "Designer": <FaPaintBrush size={40} style={{ color: '#FF7F50' }} />,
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
//   if (lowerTitle.includes("design")) return jobIcons["Designer"];
//   return jobIcons["Other"];
// };

// const JobCard = ({ job, isApplied, onApply }) => {
//   const iconElement = getIconForJob(job.title);
//   return (
//     <div className="col-md-6 col-lg-4 mb-4">
//       <div className="card h-100 shadow-sm job-card">
//         <div className="card-body d-flex flex-column align-items-center">
//           <div className="mb-3">{iconElement}</div>
//           <h5 className="card-title text-center">{job.title}</h5>
//           <p className="card-text text-muted text-center" style={{ fontSize: "0.9rem" }}>
//             Join our team as a <strong>{job.title}</strong> at {job.company} and work in {job.location}.
//           </p>
//           <ul className="list-group list-group-flush mb-3 w-100">
//             <li className="list-group-item"><strong>Company:</strong> {job.company}</li>
//             <li className="list-group-item"><strong>Location:</strong> {job.location}</li>
//             <li className="list-group-item"><strong>Salary:</strong> ₹{job.salary || "N/A"}</li>
//           </ul>
//           {isApplied ? (
//             <button className="btn btn-secondary mt-auto" disabled>
//               Applied
//             </button>
//           ) : (
//             <button className="btn gradient-btn mt-auto" onClick={onApply}>
//               Apply Now
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };
// export default JobCard;
  // return (
  //   <div className="col-md-6 col-lg-4 mb-4">
  //     <div className="card h-100 shadow-sm job-card">
  //       <div className="card-body d-flex flex-column align-items-center">
  //         <div className="mb-3">{iconElement}</div>
  //         <h5 className="card-title text-center">{job.title}</h5>
  //         <p className="card-text text-muted text-center" style={{ fontSize: "0.9rem" }}>
  //           Join our team as a <strong>{job.title}</strong> at {job.company} and work in {job.location}.
  //         </p>
  //         <ul className="list-group list-group-flush mb-3 w-100">
  //           <li className="list-group-item"><strong>Company:</strong> {job.company}</li>
  //           <li className="list-group-item"><strong>Location:</strong> {job.location}</li>
  //           <li className="list-group-item"><strong>Salary:</strong> ₹{job.salary || "N/A"}</li>
  //         </ul>
  //         <Link
  //           to="/apply"
  //           state={{ job }}
  //           className="btn gradient-btn mt-auto"
  //         >
  //           Apply Now
  //         </Link>
  //       </div>
  //     </div>
  //   </div>
  // );



// src/components/JobCard.js
import React from "react";
import { Link } from "react-router-dom";
import {
  FaChalkboardTeacher, FaUtensils, FaGift, FaHandsHelping,
  FaShoppingCart, FaTshirt, FaBriefcase, FaPaintBrush
} from "react-icons/fa";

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

const JobCard = ({ job, isApplied }) => {
  const iconElement = getIconForJob(job.title);

  return (
    <div className="col-md-6 col-lg-4 mb-4">
      <div className="card h-100 shadow-sm job-card">
        <div className="card-body d-flex flex-column align-items-center">
          <div className="mb-3">{iconElement}</div>
          <h5 className="card-title text-center">{job.title}</h5>
          <p className="card-text text-muted text-center" style={{ fontSize: "0.9rem" }}>
            Join our team as a <strong>{job.title}</strong> at {job.company} and work in {job.location}.
          </p>
          <ul className="list-group list-group-flush mb-3 w-100">
            <li className="list-group-item"><strong>Company:</strong> {job.company}</li>
            <li className="list-group-item"><strong>Location:</strong> {job.location}</li>
            <li className="list-group-item"><strong>Salary:</strong> ₹{job.salary || "N/A"}</li>
          </ul>
          {isApplied ? (
            <button className="btn btn-secondary mt-auto" disabled>
              Applied
            </button>
          ) : (
            <Link
              to="/apply"
              state={{ job }}
              className="btn gradient-btn mt-auto"
            >
              Apply Now
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobCard;
