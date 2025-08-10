import React from 'react';
import Navbar from './Navbar';
import LandingHero from './LandingHero';
import LandingHowItWorks from './LandingHowItWorks';
import LandingTemplates from './LandingTemplates';
import LandingFeatures from './LandingFeatures';
import LandingPricing from './LandingPricing';
import LandingCTA from './LandingCTA';
import LandingFooter from '../components/LandingFooter';
import { Canvas } from '@react-three/fiber';
import { BoxGeometry, Mesh, MeshBasicMaterial } from 'three';

const LandingPage = () => {
  return (
    <>
      <div className='relative z-10 mt-[120px]'>
        {/* Navbar */}
        <Navbar />
        {/* Hero Section */}
        <LandingHero />
        {/* How It Works */}
        <LandingHowItWorks />
        {/* Fetures */}
        <LandingFeatures />
        {/* Templates */}
        <LandingTemplates />
        {/* Pricing */}
        <LandingPricing />
        {/* CTA */}
        <LandingCTA />
        <hr />
        {/* Footer */}
        <LandingFooter />
      </div>
    </>
  );
};

export default LandingPage;