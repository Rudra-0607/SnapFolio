import React from 'react'

const LandingHero = () => {
    return (
        <section className="flex flex-col items-center justify-center text-center px-4 py-8 md:py-20 my-5 md:mt-40">
            <div className="max-w-5xl mx-auto">
                {/* Headline */}
                <h1 className="text-4xl md:text-7xl font-extrabold leading-tight text-gray-900">
                    AUTO <span className='text-orange-500'>GENERATE</span> YOUR PORTFOLIO WITH <span className='text-orange-500'>AI.</span>
                </h1>

                {/* Subheading */}
                <p className="mt-6 text-md md:text-lg text-gray-600">
                    Generate a stunning, personalized portfolio website in minutes using AI, <br className="hidden sm:inline" /> your resume, and your professional profiles.
                </p>

                {/* Call-to-Action (CTA) Buttons */}
                <div className="mt-8 md:mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button className="text-lg md:text-xl px-8 py-3 rounded-full text-sm font-semibold text-white bg-gray-900 transition-colors duration-200 hover:bg-gray-700">
                        Start for Free
                    </button>
                    <button className="text-lg md:text-xl px-8 py-3 rounded-full text-sm font-semibold text-gray-700 border border-gray-300 transition-colors duration-200 hover:bg-gray-100">
                        View Demo
                    </button>
                </div>

                {/* Note */}
                <p className="mt-6 text-sm md:text-lg text-gray-500">
                    No credit card required.
                </p>
            </div>
        </section>
    )
}

export default LandingHero