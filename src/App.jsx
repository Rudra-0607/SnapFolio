import React from 'react';
// Import the Navigate component from react-router-dom for redirects
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Import your page components
import LandingPage from './pages/Landingpage';
import Login from './pages/Auth/Login';
import Homepage from './pages/Homepage';
import SignUp from './pages/Auth/Signup';
import ForgotPassword from './pages/Auth/ForgotPassword';

// Import the ProtectedRoute component
// Ensure the path is correct based on where you saved ProtectedRoute.js


// You might not need BackgroundAnimation imported here if it's a global background
// and not tied to specific route rendering. If it's a component that wraps your entire app,
// then keeping it here is fine.
import BackgroundAnimation from './components/BackgroundAnimation';
import ProtectedRoute from './pages/Auth/ProtectedRoute';

function App() {
  return (
    <div className="min-h-screen font">
      {/* BackgroundAnimation can stay outside the Router if it's meant to be global */}
      <BackgroundAnimation /> 
      <Router>
        <Routes>
          {/* Public routes - accessible to anyone */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/resetpassword" element={<ForgotPassword />} /> 
          {/* Corrected path for ForgotPassword to match the component's internal navigation */}

          {/* Protected Route - only accessible if authenticated */}
          <Route 
            path="/home" 
            element={
              <ProtectedRoute>
                <Homepage />
              </ProtectedRoute>
            } 
          />

          {/* Fallback route: Redirects any unmatched paths to the landing page or login */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
