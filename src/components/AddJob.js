import React, { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";

const AddJob = () => {
  const [jobTitle, setJobTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [salary, setSalary] = useState("");
  const [category, setCategory] = useState("");

  // New Fields
  const [about, setAbout] = useState("");
  const [officeLocation, setOfficeLocation] = useState("");
  const [phone, setPhone] = useState("");
  const [employees, setEmployees] = useState("");
  const [interviewSlots, setInterviewSlots] = useState("");

  const [submitted, setSubmitted] = useState(false);

  const isValidTime = (time) => {
  return /^([1-9]|1[0-2]):[0-5][0-9]\s?(AM|PM)$/i.test(time);
};


  // const addJobToDB = async () => {
  //   try {
  //     await addDoc(collection(db, "jobs"), {
  //       title: jobTitle,
  //       company,
  //       location,
  //       salary,
  //       category,
  //       about,
  //       officeLocation,
  //       phone,
  //       employees,
  //       interviewSlots: interviewSlots.split(",").map(slot => slot.trim()),
  //       timestamp: new Date(),
  //     });

  //     setSubmitted(true);

  //     // Clear all fields after submit
  //     setJobTitle("");
  //     setCompany("");
  //     setLocation("");
  //     setSalary("");
  //     setCategory("");
  //     setAbout("");
  //     setOfficeLocation("");
  //     setPhone("");
  //     setEmployees("");
  //     setInterviewSlots("");

  //     setTimeout(() => setSubmitted(false), 3000);
  //   } catch (error) {
  //     console.error("Error adding job:", error);
  //     alert("❌ Failed to add job.");
  //   }
  // };

  const addJobToDB = async () => {
  const slotsArray = interviewSlots.split(",").map((slot) => slot.trim());

  // 🔒 Validate each slot format
  const invalidSlots = slotsArray.filter((slot) => !isValidTime(slot));
  if (invalidSlots.length > 0) {
    alert(`❌ Invalid time format: ${invalidSlots.join(", ")}. Please use format like '9:00 AM'.`);
    return;
  }

  try {
    await addDoc(collection(db, "jobs"), {
      title: jobTitle,
      company,
      location,
      salary,
      category,
      about,
      officeLocation,
      phone,
      employees,
      interviewSlots: slotsArray,
      timestamp: new Date(),
    });
    alert("✅ Job added successfully!");
    setJobTitle("");
    setCompany("");
    setLocation("");
    setSalary("");
    setCategory("Cooking");
    setAbout("");
    setOfficeLocation("");
    setPhone("");
    setEmployees("");
    setInterviewSlots("");
  } catch (error) {
    console.error("Error adding job: ", error);
    alert("❌ Failed to add job.");
  }
};


  return (
    <div className="position-relative d-flex justify-content-center align-items-start min-vh-100 py-5">
      {/* Background Image Overlay */}
      <div
        style={{
          backgroundImage: "url('/hero.jpg')",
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

      <div
        className="shadow-lg p-5 rounded position-relative"
        style={{
          maxWidth: "700px",
          width: "100%",
          backgroundColor: "#fff8f0",
          zIndex: 2,
        }}
      >
        <h3 className="text-center mb-4" style={{ color: "#143642" }}>
          Add a Job Opening
        </h3>

        {submitted && (
          <div
            className="alert text-center"
            style={{
              backgroundColor: "#D5E8D4",
              color: "#276749",
              border: "1px solid #C6F6D5",
            }}
            role="alert"
          >
            ✅ Job submitted successfully!
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            addJobToDB();
          }}
        >
          {/* Existing Fields */}
        <div className="row">
          <div className="col-12 col-md-6 mb-3">
            <label className="form-label" style={{ fontWeight: "600" }}>
              Job Title
            </label>
            <input
              type="text"
              className="form-control"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value.replace(/\b\w/g, char => char.toUpperCase()))}
              required
              style={{ borderColor: "#C1440E", borderRadius: "12px" }}
            />
          </div>

          <div className="col-12 col-md-6 mb-3">
            <label className="form-label" style={{ fontWeight: "600" }}>
              Company Name
            </label>
            <input
              type="text"
              className="form-control"
              value={company}
              onChange={(e) => setCompany(e.target.value.replace(/\b\w/g, char => char.toUpperCase()))}
              required
              style={{ borderColor: "#C1440E", borderRadius: "12px" }}
            />
          </div>
        </div>

        <div className="row">
          <div className="col-12 col-md-6 mb-3">
            <label className="form-label" style={{ fontWeight: "600" }}>
              Location
            </label>
            <input
              type="text"
              className="form-control"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
              style={{ borderColor: "#C1440E", borderRadius: "12px" }}
            />
          </div>

          <div className="col-12 col-md-6 mb-3">
            <label className="form-label" style={{ fontWeight: "600" }}>
              Job Category
            </label>
            <select
              className="form-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
              style={{ borderColor: "#C1440E", borderRadius: "12px" }}
            >
              <option value="">Select a category</option>
              <option value="Sewing">Sewing/Weaving</option>
              <option value="Tutoring">Tutoring</option>
              <option value="Cooking">Cooking</option>
              <option value="Handicrafts">Handicrafts</option>
              <option value="Babysitting">Gift Packing</option>
            </select>
          </div>
        </div>


          <div className="mb-3">
            <label className="form-label" style={{ fontWeight: "600" }}>
              Expected Salary (₹/month)
            </label>
            <input
              type="number"
              className="form-control"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
              style={{ borderColor: "#C1440E", borderRadius: "12px" }}
            />
          </div>

          {/* New Fields */}
          <hr />
          <h5 style={{ color: "#C1440E", marginBottom: "15px" }}>
            Company Details
          </h5>

          <div className="mb-3">
            <label className="form-label" style={{ fontWeight: "600" }}>
              About the Company
            </label>
            <textarea
              className="form-control"
              value={about}
              onChange={(e) => setAbout(e.target.value)}
              rows="3"
              style={{ borderColor: "#C1440E", borderRadius: "12px" }}
              required
            ></textarea>
          </div>

        <div className="row">
          <div className="col-12 col-md-6 mb-3">
            <label className="form-label" style={{ fontWeight: "600" }}>
              Office Location
            </label>
            <input
              type="text"
              className="form-control"
              value={officeLocation}
              onChange={(e) => setOfficeLocation(e.target.value)}
              required
              style={{ borderColor: "#C1440E", borderRadius: "12px" }}
            />
          </div>

          <div className="col-12 col-md-6 mb-3">
            <label className="form-label" style={{ fontWeight: "600" }}>
              Phone Number
            </label>
            <input
              type="tel"
              className="form-control"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              pattern="[0-9]{10}"
              title="Enter a 10-digit number"
              required
              style={{ borderColor: "#C1440E", borderRadius: "12px" }}
            />
          </div>
        </div>

          <div className="mb-3">
            <label className="form-label" style={{ fontWeight: "600" }}>
              Number of Employees
            </label>
            <input
              type="number"
              className="form-control"
              value={employees}
              onChange={(e) => setEmployees(e.target.value)}
              required
              style={{ borderColor: "#C1440E", borderRadius: "12px" }}
            />
          </div>

          <div className="mb-4">
            <label className="form-label" style={{ fontWeight: "600" }}>
              Interview Slots (Comma Separated)
            </label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. 10:00 AM, 2:00 PM, 4:30 PM"
              value={interviewSlots}
              onChange={(e) => setInterviewSlots(e.target.value)}
              required
              style={{ borderColor: "#C1440E", borderRadius: "12px" }}
            />
          </div>

          <button
            type="submit"
            className="btn w-100"
            style={{
              backgroundColor: "#143642",
              color: "#fff",
              border: "none",
              transition: "0.3s",
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = "#0f2a32")}
            onMouseOut={(e) => (e.target.style.backgroundColor = "#143642")}
          >
            Submit Job
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddJob;

