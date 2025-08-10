import React from 'react';
import Resumeicon from '../assets/icons/resume.png';
import Giticon from '../assets/icons/git.png';
import Aiicon from '../assets/icons/generative.png'
import Domainicon from '../assets/icons/domain.png'
import Editicon from '../assets/icons/pencil.png'
import Analyticicon from '../assets/icons/data-analytics.png'

const LandingFeatures = () => {
  const features = [
    {
      title: 'Resume Parsing',
      description:
        'Automatically extracts information from your resume with advanced AI technology',
      icon: Resumeicon,
    },
    {
      title: 'GitHub Integration',
      description:
        'Auto-imports your top repositories and showcases your coding projects',
      icon:Giticon,
    },
    {
      title: 'AI-Powered Design',
      description:
        'Smart template suggestions based on your profession and industry',
      icon:Aiicon,
    },
    {
      title: 'Custom Domain',
      description:
        'Get your professional URL like username.portfolio.ai (optional)',
      icon:Domainicon,
    },
    {
      title: 'Edit Anytime',
      description:
        'Make changes through our intuitive dashboard whenever you need',
      icon:Editicon,
    },
    {
      title: 'Analytics',
      description:
        "Track views, engagement, and optimize your portfolio's performance",
      icon:Analyticicon,
    },
  ];

  return (
    <section className="md:px-20 md:py-20 py-10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-7xl font-extrabold leading-tight text-gray-900">
            Powerful <span className="text-orange-600">Features</span>
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Everything you need to create a stunning portfolio that stands out
            from the crowd
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 ">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow-md border border-gray-200"
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="p-3 rounded-full"><img src={feature.icon} alt=""  className="w-7 h-7"/></div>
                <h3 className="text-xl font-semibold text-gray-800">
                  {feature.title}
                </h3>
              </div>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LandingFeatures;