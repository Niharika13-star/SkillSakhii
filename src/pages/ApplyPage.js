
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db, auth } from "../firebase";

const ApplyPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const job = location.state?.job;

  const [message, setMessage] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    address: "",
    experience: "",
    selectedSlot: "",
  });

  if (!job) {
    return (
      <div className="text-center mt-5">
        <h3>Job details not found ❌</h3>
      </div>
    );
  }

  const categoryBackgrounds = {
    "Cooking": "url('cooking.jpg')",
    "Weaving/Sewing": "url('weaving.jpg')",
    "Handmade products": "url('handmade.jpg')",
    "Gift Packing": "url('giftPacking.jpg')",
    "Online Tutors": "url('onlineTutor.jpg')",
    "Designer": "url('designer.jpg')",
    "Other": "url('other.jpg')",
  };

  const jobBackground = categoryBackgrounds[job.category] || categoryBackgrounds["Other"];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // const handleFormSubmit = async (e) => {
  //   e.preventDefault();
  //   try {
  //     const user = auth.currentUser;
  //     if (!user) return alert("You must be logged in to apply!");

  //     // Prevent duplicate applications
  //     const appliedJobs = JSON.parse(localStorage.getItem("appliedJobs")) || [];
  //     if (appliedJobs.includes(job.id)) {
  //       setMessage("You have already applied to this job.");
  //       return;
  //     }

  //     await addDoc(collection(db, "Applications"), {
  //       ...formData,
  //       jobTitle: job.title,
  //       jobId: job.id,
  //       company: job.company,
  //       category: job.category,
  //       userEmail: user.email,
  //       timestamp: serverTimestamp(),
  //     });

  //     // Save to localStorage to prevent reapplying
  //     appliedJobs.push(job.id);
  //     localStorage.setItem("appliedJobs", JSON.stringify(appliedJobs));

  //     setMessage("Application submitted successfully ✅");

  //     // Navigate after short delay
  //     setTimeout(() => navigate("/"), 2000);
  //   } catch (error) {
  //     console.error("Error submitting application: ", error);
  //     setMessage("Failed to submit. Please try again.");
  //   }
  // };
  const handleFormSubmit = async (e) => {
  e.preventDefault();

  try {
    const user = auth.currentUser;
    if (!user) return alert("You must be logged in to apply!");

    const appliedJobs = JSON.parse(localStorage.getItem("appliedJobs")) || [];

    // Prevent duplicate applications
    if (appliedJobs.includes(job.id)) {
      alert("You have already applied for this job.");
      return;
    }

    await addDoc(collection(db, "Applications"), {
      ...formData,
      jobTitle: job.title,
      jobId: job.id,
      company: job.company,
      category: job.category,
      userEmail: user.email,
      timestamp: serverTimestamp(),
    });

    // Save to localStorage
    appliedJobs.push(job.id);
    localStorage.setItem("appliedJobs", JSON.stringify(appliedJobs));

    alert("Application submitted successfully ✅");
    navigate("/");

  } catch (error) {
    console.error("Error submitting application: ", error);
    alert("Failed to submit. Please try again.");
  }
};

  return (
    <div className="position-relative d-flex justify-content-center align-items-start min-vh-100 py-5">
      {/* Background Image */}
      <div
        style={{
          backgroundImage: jobBackground,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(8px)",
          opacity: 0.2,
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 1,
        }}
      ></div>

      {/* Job Card */}
      <div
        className="shadow-lg p-5 rounded position-relative"
        style={{
          maxWidth: "800px",
          width: "100%",
          backgroundColor: "#fff8f0",
          zIndex: 2,
        }}
      >
        <h2 className="mb-4 text-center" style={{ color: "#143642" }}>
          {job.title}
        </h2>

        <div className="mb-3"><strong>Company:</strong> {job.company}</div>
        <div className="mb-3"><strong>Location:</strong> {job.location}</div>
        <div className="mb-3"><strong>Salary:</strong> ₹{job.salary} /month</div>
        <div className="mb-3"><strong>Category:</strong> {job.category}</div>

        <hr />

        <h5 style={{ color: "#C1440E" }}>About the Company</h5>
        <p>{job.about}</p>

        <div className="mb-3"><strong>Office Location:</strong> {job.officeLocation}</div>
        <div className="mb-3"><strong>Contact Number:</strong> {job.phone}</div>
        <div className="mb-3"><strong>Number of Employees:</strong> {job.employees}</div>

        <div className="text-center mt-4">
          <button
            className="btn"
            style={{
              backgroundColor: "#143642",
              color: "#fff",
              padding: "10px 30px",
              borderRadius: "12px",
              fontSize: "18px",
            }}
            onClick={() => setShowForm(true)}
          >
            Submit your application
          </button>
        </div>

        {/* Alert Message */}
        {message && (
          <div className="alert alert-info text-center mt-4" role="alert">
            {message}
          </div>
        )}
      </div>

      {/* Application Form */}
      {showForm && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 999 }}
        >
          <div
            className="bg-white p-5 rounded shadow"
            style={{ width: "400px", maxWidth: "90%" }}
          >
            <h4 className="mb-4 text-center" style={{ color: "#143642" }}>Application Form</h4>
            <form onSubmit={handleFormSubmit}>
              <div className="mb-3">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Your Name"
                  required
                />
              </div>
              <div className="mb-3">
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Your Age"
                  required
                />
              </div>
              <div className="mb-3">
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Your Address"
                  required
                />
              </div>
              <div className="mb-3">
                <input
                  type="text"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Experience (if any)"
                />
              </div>

              {job.interviewSlots && (
                <div className="mb-3">
                  <strong>Choose a comfortable Interview Slot:</strong>
                  <div style={{ paddingLeft: "20px", marginTop: "10px" }}>
                    {(Array.isArray(job.interviewSlots) ? job.interviewSlots : job.interviewSlots.split(",")).map((slot, index) => (
                      <div key={index} className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          name="selectedSlot"
                          value={slot.trim()}
                          id={`slot-${index}`}
                          onChange={handleChange}
                          required
                        />
                        <label className="form-check-label" htmlFor={`slot-${index}`}>
                          {slot.trim()}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="d-flex justify-content-between">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn"
                  style={{ backgroundColor: "#143642", color: "#fff" }}
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ApplyPage;
