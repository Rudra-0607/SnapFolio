import React from 'react';
// Import your PNG icons here for social media
import GitHubIcon from '../assets/icons/github-sign.png';
import LinkedInIcon from '../assets/icons/linkedin.png';
import InstaIcon from '../assets/icons/instagram (1).png';
import SettingIcon from '../assets/icons/settings.png'

const LandingFooter = () => {
  return (
    <footer className="bg-white py-8 border-t border-gray-100 md:px-40">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8 md:gap-16">
          {/* Left Section: Logo, Text, Social Icons */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left w-full md:w-1/3">
            <h3 className="text-2xl font-bold text-gray-800">FolioForge</h3>
            <p className="mt-4 text-gray-600 max-w-xs">
              Generate stunning, professional portfolios in seconds with the power of AI. Transform your career with beautiful design.
            </p>
            <div className="mt-2 flex space-x-1">
              <a href="#" className="p-2 rounded-full hover:bg-gray-200 transition-colors duration-200">
                <img src={GitHubIcon} alt="GitHub" className="w-7 h-7" />
              </a>
              <a href="#" className="p-2 rounded-full hover:bg-gray-200 transition-colors duration-200">
                <img src={LinkedInIcon} alt="LinkedIn" className="w-7 h-7" />
              </a>
              <a href="#" className="p-2 rounded-full hover:bg-gray-200 transition-colors duration-200">
                <img src={InstaIcon} alt="LinkedIn" className="w-7 h-7" />
              </a>
            </div>
          </div>

          {/* Right Section: Product Links */}
          <div className="w-full md:w-2/3 flex justify-center md:justify-end">
            <div className="text-center md:text-left">
              {/* Removed: <h4 className="text-lg font-semibold text-gray-800 mb-4">Product</h4> */}
              <ul className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-10 text-gray-600">
                <li><a href="#" className="hover:text-orange-600 transition-colors duration-200">How It Works</a></li>
                <li><a href="#" className="hover:text-orange-600 transition-colors duration-200">Features</a></li>
                <li><a href="#" className="hover:text-orange-600 transition-colors duration-200">Templates</a></li>
                <li><a href="#" className="hover:text-orange-600 transition-colors duration-200">Pricing</a></li>
                <li><a href="#" className="hover:text-orange-600 transition-colors duration-200">Demo</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Copyright and Made with Love */}
        <div className="pt-5 border-t border-gray-100 text-center text-sm text-gray-500 flex flex-col sm:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} FolioForge. All rights reserved.</p>
          <p className="mt-2 sm:mt-0 flex  ">
             <img src={SettingIcon} alt="" className='w-4 h-4 settingicon'/> &nbsp; Made By Team FolioForge
          </p>
        </div>
      </div>
    </footer>
  );
};

export default LandingFooter;
