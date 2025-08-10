import React from 'react';
// Import your PNG icons here.
import UploadIcon from '../assets/icons/upload.png';
import GitHubIcon from '../assets/icons/github-sign.png';
import LinkedInIcon from '../assets/icons/linkedin.png';
import SparklesIcon from '../assets/icons/sparkler.png';

const LandingHowItWorks = () => {
  return (
    <section className="md:px-20 md:py-15">
      <div className="container mx-auto px-4 text-center">
        {/* Section Heading */}
        <h2 className="text-4xl md:text-7xl font-extrabold leading-tight text-gray-900">
          How It <span className="text-orange-600">Works</span>
        </h2>
        <p className="mt-4 text-lg md:text-xl text-gray-600">
          Get your professional portfolio up and running in just three simple steps.
        </p>

        {/* Steps Container */}
        <div className="mt-10 md:mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Step 1 Card: Upload Resume */}
          <div className="py-5 px-0 md:p-8 rounded-xl shadow-md border border-gray-200 bg-white">
            <div className="flex justify-center items-center">
              <span className="relative z-10 px-4 py-2 text-xl font-bold text-white bg-orange-600 rounded-full">
                01
              </span>
              <div className="p-3 rounded-full text-orange-600 flex justify-center items-center">
                <img src={UploadIcon} alt="Upload Icon" className="w-8 h-8" />
              </div>
            </div>
            <h3 className="mt-6 text-xl font-bold text-gray-800">
              Upload Resume
            </h3>
            <p className="mt-2 text-gray-600">
              Simply upload your resume in PDF or DOC format. Our AI extracts key information automatically.
            </p>
          </div>

          {/* Step 2 Card: Connect GitHub/LinkedIn */}
          <div className="py-5 px-0 md:p-8 rounded-xl shadow-md border border-gray-200 bg-white">
            <div className="flex justify-center items-center">
              <span className="relative z-10 px-4 py-2 text-xl font-bold text-white bg-orange-600 rounded-full">
                02
              </span>
              <div className="p-3 rounded-full text-orange-600 flex gap-2 justify-center items-center">
                <img src={GitHubIcon} alt="GitHub Icon" className="w-10 h-10" />
                <img src={LinkedInIcon} alt="LinkedIn Icon" className="w-10 h-10" />
              </div>
            </div>
            <h3 className="mt-6 text-xl font-bold text-gray-800">
              Connect GitHub/LinkedIn
            </h3>
            <p className="mt-2 text-gray-600">
              Link your GitHub repositories and LinkedIn profile to showcase your projects and experience.
            </p>
          </div>

          {/* Step 3 Card: Get AI-Powered Portfolio */}
          <div className="py-5 px-2 md:p-8 rounded-xl shadow-md border border-gray-200 bg-white">
            <div className="flex justify-center items-center">
              <span className="relative z-10 px-4 py-2 text-xl font-bold text-white bg-orange-600 rounded-full">
                03
              </span>
              <div className="p-3 rounded-full text-orange-600 flex justify-center items-center">
                <img src={SparklesIcon} alt="Sparkles Icon" className="w-8 h-8" />
              </div>
            </div>
            <h3 className="mt-6 text-xl font-bold text-gray-800">
              Get Your AI-Powered Portfolio
            </h3>
            <p className="mt-2 text-gray-600">
              Watch as AI generates a stunning, professional portfolio tailored to your career and skills.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LandingHowItWorks;