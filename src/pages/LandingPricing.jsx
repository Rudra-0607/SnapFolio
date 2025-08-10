import React, { useState } from 'react';
import Freeicon from '../assets/icons/free.png'
import Paidicon from '../assets/icons/crown.png'

const LandingPricing = () => {
    // State to manage which plan is "selected" or "most popular"
    // Defaulting to 'pro' as per the reference image
    const [selectedPlan, setSelectedPlan] = useState('pro');

    return (
        <section className="md:px-20 md:py-20 md:pb-10 py-10">
            <div className="container mx-auto px-4 text-center">
                {/* Section Heading */}
                <h2 className="text-4xl md:text-7xl font-extrabold leading-tight text-gray-900">
                    Simple <span className="text-orange-600">Pricing</span>
                </h2>
                <p className="mt-4 text-lg text-gray-600">
                    Start free and upgrade when you're ready for advanced features
                </p>

                {/* Pricing Cards Container */}
                <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {/* Free Plan Card */}
                    <div
                        className={`p-8 rounded-xl shadow-md border ${selectedPlan === 'free' ? 'border-[#374151] border-2' : 'border-gray-200'
                            } bg-white flex flex-col items-center transition-all duration-300`}
                        onClick={() => setSelectedPlan('free')} // Allows clicking to select
                    >
                        <div className="p-4 rounded-full  text-orange-600 border border-[#374151]">
                            {/* Placeholder for Free Plan Icon (e.g., Sparkles) */}
                            <img src={Freeicon} alt="Free Icon" className="w-8 h-8" />
                        </div>
                        <h3 className="mt-6 text-2xl font-bold text-gray-800">
                            Free
                        </h3>
                        <p className="mt-2 text-gray-600 text-sm">
                            Perfect for getting started
                        </p>
                        <p className="mt-4 text-4xl font-extrabold text-gray-900">
                            $0<span className="text-lg font-medium text-gray-500">/forever</span>
                        </p>

                        <ul className="mt-8 space-y-3 text-left w-full text-gray-700">
                            <li className="flex items-center">
                                <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                Upload resume & connect GitHub
                            </li>
                            <li className="flex items-center">
                                <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                AI-generated portfolio
                            </li>
                            <li className="flex items-center">
                                <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                1 professional template
                            </li>
                            <li className="flex items-center">
                                <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                Basic customization
                            </li>
                            <li className="flex items-center">
                                <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                portfolio.yourname.com subdomain
                            </li>
                        </ul>

                        <button className="mt-10 w-full text-lg md:text-xl px-8 py-3 rounded-full text-sm font-semibold text-white bg-gray-900 transition-colors duration-200 hover:bg-gray-700">
                            Get Started Free
                        </button>
                    </div>

                    {/* Pro Plan Card */}
                    <div
                        className={`relative p-8 rounded-xl shadow-lg ${selectedPlan === 'pro' ? 'border-[#374151] border-2' : 'border-gray-200'
                            } bg-white flex flex-col items-center transition-all duration-300`}
                        onClick={() => setSelectedPlan('pro')} // Allows clicking to select
                    >
                        {selectedPlan === 'pro' && (
                            <span className="absolute -top-4 px-4 py-1 text-xs font-semibold text-white bg-[#374151] border-[#374151] border-2 rounded-full shadow-md">
                                Most Popular
                            </span>
                        )}
                        <div className="p-4 rounded-full  text-orange-600  border border-[#374151]">
                            {/* Placeholder for Pro Plan Icon (e.g., Crown) */}
                            <img src={Paidicon} alt="Pro Icon" className="w-8 h-8" />
                        </div>
                        <h3 className="mt-6 text-2xl font-bold text-gray-800">
                            Pro
                        </h3>
                        <p className="mt-2 text-gray-600 text-sm">
                            For serious professionals
                        </p>
                        <p className="mt-4 text-4xl font-extrabold text-gray-900">
                            $9<span className="text-lg font-medium text-gray-500">/month</span>
                        </p>

                        <ul className="mt-8 space-y-3 text-left w-full text-gray-700">
                            <li className="flex items-center">
                                <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                Everything in Free
                            </li>
                            <li className="flex items-center">
                                <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                10+ premium templates
                            </li>
                            <li className="flex items-center">
                                <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                Custom domain support
                            </li>
                            <li className="flex items-center">
                                <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                Advanced analytics
                            </li>
                            <li className="flex items-center">
                                <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                Priority support
                            </li>
                            <li className="flex items-center">
                                <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                LinkedIn integration
                            </li>
                            <li className="flex items-center">
                                <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                Custom branding
                            </li>
                        </ul>
                        <button className="mt-10 w-full text-lg md:text-xl px-8 py-3 rounded-full text-sm font-semibold text-white bg-gray-900 transition-colors duration-200 hover:bg-gray-700">
                            Upgrade to Pro
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LandingPricing;