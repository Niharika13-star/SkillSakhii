import React, { useState } from 'react';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';

export default function ContactUs() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addDoc(collection(db, 'feedback'), {
        name,
        phone,
        feedback,
        timestamp: new Date(),
      });

      setSubmitted(true);
      setName('');
      setPhone('');
      setFeedback('');

      setTimeout(() => setSubmitted(false), 3000);
    } catch (error) {
      console.error('Error adding feedback:', error);
    }
  };

  return (
    <div className="position-relative d-flex justify-content-center align-items-center vh-100 px-3">
      {/* Background Image Overlay */}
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
        className="shadow-lg p-4 p-md-5 rounded position-relative w-100"
        style={{
          maxWidth: '600px',
          width: '100%',
          backgroundColor: '#fff8f0',
          // borderLeft: '6px solid #C1440E',
          zIndex: 2,
        }}
      >
        <h2 className="text-center mb-4" style={{ color: '#143642' }}>We value your feedback</h2>

        {submitted && (
          <div
            className="alert text-center"
            style={{
              backgroundColor: '#D5E8D4',
              color: '#276749',
              border: '1px solid #C6F6D5',
            }}
            role="alert"
          >
            ✅ Feedback submitted successfully!
          </div>
        )}

        <form onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-12 col-md-6 mb-3">
            <label className="form-label" style={{ color: '#333' }}>Your Name</label>
            <input
              type="text"
              className="form-control"
              style={{ borderColor: '#C1440E', borderRadius: '12px' }}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="col-12 col-md-6 mb-3">
            <label className="form-label" style={{ color: '#333' }}>Phone Number</label>
            <input
              type="tel"
              className="form-control"
              style={{ borderColor: '#C1440E' ,  borderRadius: '12px' }}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>
        </div>


          <div className="mb-4">
            <label className="form-label" style={{ color: '#333' }}>Your Experience / Complaint</label>
            <textarea
              className="form-control"
              rows="4"
              style={{ borderColor: '#C1440E', borderRadius: '12px' }}
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="btn w-100"
            style={{
              backgroundColor: '#143642',
              color: '#fff',
              border: 'none',
              transition: '0.3s',
            }}
            onMouseOver={(e) => (e.target.style.backgroundColor = '#0f2a32')}
            onMouseOut={(e) => (e.target.style.backgroundColor = '#143642')}
          >
            Submit Feedback
          </button>
        </form>
      </div>
    </div>
  );
}
