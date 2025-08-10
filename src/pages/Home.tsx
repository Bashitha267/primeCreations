import React from 'react';
import Hero from '../components/Hero';
import EventSection from '../components/EventSection';
import WebDevSection from '../components/WebDevSection';
import GraphicSection from '../components/GraphicSection';

const Home = () => {
  return (
    <div>
      <Hero />
      <EventSection />
      <WebDevSection />
      <GraphicSection />
    </div>
  );
};

export default Home;