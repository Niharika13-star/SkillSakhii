import React, { useState } from 'react';
import { createUserWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { auth, db, googleProvider } from '../firebase';
import { doc, setDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import { FcGoogle } from 'react-icons/fc';

const skillOptions = ["Tutoring", "Cooking", "Weaving", "Handicrafts", "Sales", "Gift Packing"];

const SignUp = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullname: "",
    address: "",
    phone: "",
    email: "",
    password: "",
    skills: [],
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSkillChange = (skill) => {
    const updatedSkills = formData.skills.includes(skill)
      ? formData.skills.filter(s => s !== skill)
      : [...formData.skills, skill];
    setFormData({ ...formData, skills: updatedSkills });
  };

  const handleGoogleSignUp = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      
      await setDoc(doc(db, "users", user.uid), {
        fullname: user.displayName || "",
        email: user.email,
        skills: [],
      });

      navigate('/');
    } catch (error) {
      setError("Failed to sign up with Google. Please try again.");
      setTimeout(() => setError(""), 3000);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );
      const user = userCredential.user;
  
      await setDoc(doc(db, "users", user.uid), {
        fullname: formData.fullname,
        address: formData.address,
        phone: formData.phone,
        email: formData.email,
        skills: formData.skills,
      });
  
      setSubmitted(true);
      setFormData({
        fullname: "",
        address: "",
        phone: "",
        email: "",
        password: "",
        skills: [],
      });
  
      setTimeout(() => {
        setSubmitted(false);
        navigate('/');
      }, 2000);
    } catch (error) {
      setError(error.message);
      setTimeout(() => setError(""), 3000);
    }
  };

  return (
    <div className="position-relative d-flex justify-content-center align-items-start min-vh-100 py-4 py-md-5">
      <div
        style={{
          backgroundImage: "url('/hero.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(8px)',
          opacity: 0.2,
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 1,
        }}
      ></div>

      <div
        className="shadow-lg position-relative p-4 p-sm-5 my-5 mx-3 mx-sm-0"
        style={{
          // height:'105vh',
          // minHeight: 'calc(100vh - 60px)',
          maxWidth: '600px',
          width: '100%',
          borderRadius: '20px',
          backgroundColor: '#fff8f0',
          // justifyContent:'center',
          // alignItems:'center',
          zIndex: 2,
        }}
      >
        <h2 className="text-center mb-3 fs-4 fs-md-2" style={{ color: '#143642' }}>Sign Up Here!</h2>

        {submitted && (
          <div className="alert alert-success text-center">
            🎉 You have successfully signed up!
          </div>
        )}

        {error && (
          <div className="alert alert-danger text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-2">
            <label htmlFor="email" className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              id="email"
              value={formData.email}
              onChange={handleChange}
              required
              style={{ borderRadius: '12px', borderColor: '#C1440E' }}
            />
          </div>

          <div className="mb-2">
            <label htmlFor="password" className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              id="password"
              value={formData.password}
              onChange={handleChange}
              required
              style={{ borderRadius: '12px', borderColor: '#C1440E' }}
            />
          </div>

          <div className="mb-2">
            <label htmlFor="fullname" className="form-label">Full Name</label>
            <input
              type="text"
              className="form-control"
              id="fullname"
              value={formData.fullname}
              onChange={handleChange}
              required
              style={{ borderRadius: '12px', borderColor: '#C1440E' }}
            />
          </div>

          <div className="mb-2">
            <label htmlFor="address" className="form-label">Address</label>
            <input
              type="text"
              className="form-control"
              id="address"
              value={formData.address}
              onChange={handleChange}
              required
              style={{ borderRadius: '12px', borderColor: '#C1440E' }}
            />
          </div>

          <div className="mb-2">
            <label htmlFor="phone" className="form-label">Phone Number</label>
            <input
              type="tel"
              className="form-control"
              id="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              style={{ borderRadius: '12px', borderColor: '#C1440E' }}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Your Skills</label>
            <div className="d-flex flex-wrap gap-2">
              {skillOptions.map((skill) => (
                <div key={skill} className="form-check" style={{ minWidth: '120px' }}>
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id={skill}
                    checked={formData.skills.includes(skill)}
                    onChange={() => handleSkillChange(skill)}
                    style={{ cursor: 'pointer' }}
                  />
                  <label className="form-check-label" htmlFor={skill}>
                    {skill}
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="d-grid gap-2">
            <button
              type="submit"
              className="btn"
              style={{
                backgroundColor: '#143642',
                color: '#fff',
                border: 'none',
                transition: '0.3s',
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = '#0f2a32')}
              onMouseOut={(e) => (e.target.style.backgroundColor = '#143642')}
            >
              Sign Up
            </button>

            <button
              type="button"
              onClick={handleGoogleSignUp}
              className="btn btn-light d-flex align-items-center justify-content-center gap-2"
              style={{
                borderRadius: '12px',
                border: '1px solid #ddd',
              }}
            >
              <FcGoogle size={20} />
              Sign up with Google
            </button>
          </div>

          <p className="text-center mt-2" style={{ fontSize: '0.9rem', color: '#333' }}>
            Already have an account?{' '}
            <span
              onClick={() => navigate('/login')}
              style={{ color: '#C1440E', cursor: 'pointer', textDecoration: 'underline' }}
            >
              Login
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default SignUp;