import React from "react";
import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import Navbar from "./components/Navbar";
import JobList from "./components/JobList";
import About from "./components/About";
import ContactUs from "./components/ContactUs";
import SignUp from "./components/Signup";
import Login from "./components/Login";
import AddJobs from "./components/AddJob";
import RecommendedJobs from './components/RecommendedJobs';
import Profile from './components/Profile';
import ApplyPage from "./pages/ApplyPage";
import MyApplications from "./components/MyApplications";



function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar title="SkillSakhi" />
        <Routes>
          <Route path="/" element={<JobList />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route 
            path="/recommended" 
            element={
              <PrivateRoute>
                <RecommendedJobs />
              </PrivateRoute>
            } 
          />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
          <Route 
            path="/add-jobs" 
            element={
              <PrivateRoute>
                <AddJobs />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/profile" 
            element={
              <PrivateRoute>
                <Profile />
              </PrivateRoute>
            } 
          />
         <Route path="/apply" element={<ApplyPage />} />
         <Route path="/my-applications" element={<MyApplications />} />
        </Routes>
      </Router>
    </AuthProvider>
   
  );
}

export default App;