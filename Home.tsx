import React from 'react';
import Hero from '../components/sections/Hero';
import FeaturedServices from '../components/sections/FeaturedServices';
import About from '../components/sections/About';
import LatestArticles from '../components/sections/LatestArticles';
import CTASection from '../components/sections/CTASection';

const Home: React.FC = () => {
  return (
    <div>
      <Hero />
      <FeaturedServices />
      <About />
      <LatestArticles />
      <CTASection />
    </div>
  );
};

export default Home;