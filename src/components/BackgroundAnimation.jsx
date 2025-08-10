import React, { useState, useEffect } from 'react';

const BackgroundAnimation = () => {
  // State to track if the screen is small (mobile)
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      // Tailwind's 'sm' breakpoint is 640px. Adjust if you have a custom breakpoint.
      setIsMobile(window.innerWidth < 640);
    };

    // Set initial state
    handleResize();

    // Add event listener for window resize
    window.addEventListener('resize', handleResize);

    // Clean up event listener on component unmount
    return () => window.removeEventListener('resize', handleResize);
  }, []); // Empty dependency array means this runs once on mount and cleans up on unmount

  // Determine the number of particles based on screen size
  const numberOfParticles = isMobile ? 5 : 15; // 5 particles for mobile, 15 for larger screens

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Gradient Orbs */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-gradient-to-br from-orange-300/20 to-orange-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-gradient-to-tr from-blue-300/20 to-purple-500/10 rounded-full blur-3xl animate-bounce" style={{animationDuration: '8s'}}></div>
      <div className="absolute top-1/2 -right-20 w-64 h-64 bg-gradient-to-bl from-cyan-300/20 to-blue-500/10 rounded-full blur-3xl animate-ping" style={{animationDuration: '6s'}}></div>
      <div className="absolute top-1/4 left-1/4 w-48 h-48 bg-gradient-to-r from-purple-300/15 to-pink-400/10 rounded-full blur-3xl animate-pulse" style={{animationDuration: '10s', animationDelay: '2s'}}></div>
      
      {/* Floating Geometric Shapes */}
      <div className="absolute top-20 left-16 w-8 h-8 bg-gradient-to-r from-orange-400/30 to-orange-600/20 rounded-lg animate-bounce" style={{animationDelay: '0s', animationDuration: '4s'}}></div>
      <div className="absolute top-32 right-32 w-6 h-6 bg-gradient-to-r from-blue-400/30 to-blue-600/20 rounded-full animate-bounce" style={{animationDelay: '1s', animationDuration: '5s'}}></div>
      <div className="absolute top-1/2 left-8 w-10 h-4 bg-gradient-to-r from-cyan-400/30 to-cyan-600/20 rounded-full animate-bounce" style={{animationDelay: '2s', animationDuration: '6s'}}></div>
      <div className="absolute bottom-32 right-20 w-7 h-7 bg-gradient-to-r from-purple-400/30 to-purple-600/20 rounded animate-bounce" style={{animationDelay: '3s', animationDuration: '4.5s'}}></div>
      <div className="absolute bottom-48 left-32 w-8 h-8 bg-gradient-to-r from-green-400/30 to-green-600/20 rounded-lg animate-bounce" style={{animationDelay: '1.5s', animationDuration: '5.5s'}}></div>
      <div className="absolute top-3/4 right-1/4 w-9 h-9 bg-gradient-to-r from-pink-400/30 to-pink-600/20 rounded-full animate-bounce" style={{animationDelay: '2.5s', animationDuration: '7s'}}></div>
      
      {/* Animated SVG Lines/Paths */}
      <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="lineGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff6b35" />
            <stop offset="100%" stopColor="#f7931e" />
          </linearGradient>
          <linearGradient id="lineGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4f46e5" />
            <stop offset="100%" stopColor="#7c3aed" />
          </linearGradient>
          <linearGradient id="lineGradient3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
        </defs>
        
        <path
          d="M0,100 Q200,50 400,100 T800,100"
          stroke="url(#lineGradient1)"
          strokeWidth="2"
          fill="none"
          className="animate-pulse"
          style={{animationDuration: '4s'}}
        />
        <path
          d="M0,200 Q300,150 600,200 T1200,200"
          stroke="url(#lineGradient2)"
          strokeWidth="2"
          fill="none"
          className="animate-pulse"
          style={{animationDuration: '6s', animationDelay: '2s'}}
        />
        <path
          d="M0,350 Q250,300 500,350 T1000,350"
          stroke="url(#lineGradient3)"
          strokeWidth="2"
          fill="none"
          className="animate-pulse"
          style={{animationDuration: '5s', animationDelay: '1s'}}
        />
      </svg>
      
      {/* Floating Particles */}
      {[...Array(numberOfParticles)].map((_, i) => (
        <div
          key={i}
          className={`absolute w-2 h-2 rounded-full opacity-30 ${
            i % 5 === 0 ? 'bg-orange-500' :
            i % 5 === 1 ? 'bg-blue-500' :
            i % 5 === 2 ? 'bg-cyan-500' :
            i % 5 === 3 ? 'bg-purple-500' : 'bg-pink-500'
          }`}
          style={{
            left: `${10 + Math.random() * 80}%`,
            top: `${10 + Math.random() * 80}%`,
            animation: `float-particle ${6 + Math.random() * 8}s infinite ease-in-out`,
            animationDelay: `${Math.random() * 8}s`
          }}
        ></div>
      ))}
      
      {/* Additional Decorative Elements */}
      <div className="absolute top-1/3 right-1/3 w-3 h-24 bg-gradient-to-b from-orange-400/25 to-transparent rounded-full animate-pulse" style={{animationDuration: '3s', animationDelay: '1s'}}></div>
      <div className="absolute bottom-1/3 left-1/3 w-3 h-20 bg-gradient-to-b from-blue-400/25 to-transparent rounded-full animate-pulse" style={{animationDuration: '4s', animationDelay: '2s'}}></div>
      
      {/* Custom CSS for particle animation */}
      <style jsx>{`
        @keyframes float-particle {
          0%, 100% {
            transform: translateY(0px) translateX(0px) scale(1);
            opacity: 0.3; /* Adjusted opacity here as well */
          }
          25% {
            transform: translateY(-20px) translateX(10px) scale(1.2);
            opacity: 0.4; /* Adjusted opacity here */
          }
          50% {
            transform: translateY(-35px) translateX(-8px) scale(0.8);
            opacity: 0.2; /* Adjusted opacity here */
          }
          75% {
            transform: translateY(-15px) translateX(15px) scale(1.1);
            opacity: 0.35; /* Adjusted opacity here */
          }
        }
      `}</style>
    </div>
  );
};

export default BackgroundAnimation;
