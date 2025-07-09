// import React, { useEffect, useState } from "react";
// import { collection, query, where, getDocs } from "firebase/firestore";
// import { db, auth } from "../firebase";

// const MyApplications = () => {
//   const [applications, setApplications] = useState([]);

//   useEffect(() => {
//     const fetchApplications = async () => {
//       const user = auth.currentUser;
//       if (!user) return;

//       const q = query(
//         collection(db, "Applications"),
//         where("userEmail", "==", user.email)
//       );

//       const querySnapshot = await getDocs(q);
//       const apps = querySnapshot.docs.map((doc) => doc.data());
//       setApplications(apps);
//     };

//     fetchApplications();
//   }, []);

//   return (
//     <div className="container mt-5">
//       <h2>My Applications</h2>
//       {applications.length === 0 ? (
//         <p>No applications found.</p>
//       ) : (
//         <div className="row">
//           {applications.map((app, idx) => (
//             <div className="col-md-4 mb-3" key={idx}>
//               <div className="card p-3 shadow">
//                 <h5>{app.jobTitle}</h5>
//                 <p><strong>Company:</strong> {app.company}</p>
//                 <p><strong>Category:</strong> {app.category}</p>
//                 <p><strong>Interview Slot:</strong> {app.selectedSlot || "Not selected"}</p>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default MyApplications;

import React, { useEffect, useState } from "react";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db, auth } from "../firebase";

const MyApplications = () => {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    const fetchApplications = async () => {
      const user = auth.currentUser;
      if (!user) return;

      const q = query(
        collection(db, "Applications"),
        where("userEmail", "==", user.email)
      );

      const querySnapshot = await getDocs(q);
      const apps = querySnapshot.docs.map((doc) => doc.data());
      setApplications(apps);
    };

    fetchApplications();
  }, []);

  return (
    <div className="container py-5">
      <h2 className="mb-4 text-center text-md-start text-dark fw-bold">
        My Applications
      </h2>

      {applications.length === 0 ? (
        <p className="text-center text-muted">No applications found.</p>
      ) : (
        <div className="row">
          {applications.map((app, idx) => (
            <div className="col-12 col-sm-6 col-md-4 mb-4" key={idx}>
              <div className="card shadow h-100 border-0 rounded-4 p-3">
                <h5 className="text-dark fw-semibold mb-2">{app.jobTitle}</h5>
                <p className="mb-1"><strong>Company:</strong> {app.company}</p>
                <p className="mb-1"><strong>Category:</strong> {app.category}</p>
                <p className="mb-0"><strong>Interview Slot:</strong> {app.selectedSlot || "Not selected"}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyApplications;

