import React from 'react';

const LandingCTA = () => {
    return (
        <section className="md:px-20 md:py-10 pt-0 pb-5">
            <div className="container mx-auto px-4 text-center">

                {/* Main Heading */}
                <h2 className="text-5xl md:text-7xl font-extrabold leading-tight text-gray-900">
                    Start Your <span className="text-orange-600">AI</span> Portfolio <span className="text-orange-600">Today</span>
                </h2>

                {/* Subheading */}
                <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
                    Join thousands of professionals who've transformed their careers with AI-powered portfolios. No credit card required.
                </p>

                {/* Call-to-Action (CTA) Buttons */}
                <div className="mt-5 md:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button className="flex items-center text-lg md:text-xl px-8 py-3 rounded-full text-sm font-semibold text-white bg-gray-900 transition-colors duration-200 hover:bg-gray-700">
                        Get Started Free
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="lucide lucide-arrow-right ml-2"
                        >
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                        </svg>
                    </button>
                    <button className="text-lg md:text-xl px-8 py-3 rounded-full text-sm font-semibold text-white bg-gray-900 transition-colors duration-200 hover:bg-gray-700">
                        View Live Demo
                    </button>
                </div>

                {/* Footer Text */}
                <p className="mt-8 text-xs text-gray-500 max-w-2xl mx-auto">
                    Free forever • No credit card required • Generate in 30 seconds
                </p>
            </div>
        </section>
    );
};

export default LandingCTA;