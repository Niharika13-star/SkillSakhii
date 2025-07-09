import React, { useState } from 'react';
import { signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../firebase';
import { useNavigate } from 'react-router-dom';
import { FcGoogle } from 'react-icons/fc';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setSuccessMsg('✅ Login successful!');
      setTimeout(() => {
        setSuccessMsg('');
        navigate('/');
      }, 1500);
    } catch (error) {
      setErrorMsg('❌ Invalid credentials or network error.');
      setTimeout(() => setErrorMsg(''), 3000);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      navigate('/');
    } catch (error) {
      setErrorMsg('❌ Google login failed.');
      setTimeout(() => setErrorMsg(''), 3000);
    }
  };

  return (
    <div className="position-relative d-flex justify-content-center align-items-center vh-100">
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
        className="p-4 p-md-5 shadow-lg position-relative login-card"
        style={{
          maxWidth: '420px',
          width: '100%',
          borderRadius: '20px',
          backgroundColor: '#fff8f0',
          zIndex: 2,
        }}
      >
        <h3 className="text-center mb-4 fs-4 fs-md-3" style={{ color: '#143642' }}>Login Here!</h3>

        {errorMsg && <div className="alert alert-danger text-center py-1">{errorMsg}</div>}
        
        {successMsg && <div className="alert alert-success text-center py-1">{successMsg}</div>}
        

        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label" style={{ color: '#333' }}>Email</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{ borderRadius: '12px', borderColor: '#C1440E' }}
            />
          </div>

          <div className="mb-4">
            <label htmlFor="password" className="form-label" style={{ color: '#333' }}>Password</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{ borderRadius: '12px', borderColor: '#C1440E' }}
            />
          </div>

          <div className="d-grid gap-2">
            <button
              type="submit"
              className="btn"
              style={{
                backgroundColor: '#143642',
                color: 'white',
                fontWeight: 'bold',
                borderRadius: '12px',
                transition: '0.3s',
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = '#0f2a32')}
              onMouseOut={(e) => (e.target.style.backgroundColor = '#143642')}
            >
              Login
            </button>

            <button
              type="button"
              onClick={handleGoogleLogin}
              className="btn btn-light w-100 d-flex align-items-center justify-content-center gap-2"
              style={{
                borderRadius: '12px',
                border: '1px solid #ddd',
              }}
            >
              <span className="me-2"><FcGoogle /></span>
              Continue with Google
            </button>
          </div>

          <p className="text-center mt-3" style={{ fontSize: '0.9rem', color: '#333' }}>
            Don't have an account?{' '}
            <span
              onClick={() => navigate('/signup')}
              style={{ color: '#C1440E', cursor: 'pointer', textDecoration: 'underline' }}
            >
              Sign Up
            </span>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;