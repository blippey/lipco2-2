import React, { useState } from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import FeaturedProperties from './FeaturedProperties';
import Team from './Team';
import Services from './Services';
import PropertiesCarousel from './PropertiesCarousel';
import Contact from './Contact';
import Footer from './Footer';

const App: React.FC = () => {
  const [selectedPropertyInquiry, setSelectedPropertyInquiry] = useState<string>('');

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <FeaturedProperties onSelectPropertyInquiry={setSelectedPropertyInquiry} />
        <Team />
        <Services />
        <PropertiesCarousel onSelectPropertyInquiry={setSelectedPropertyInquiry} />
        <Contact prefilledProperty={selectedPropertyInquiry} />
      </main>
      <Footer />
    </div>
  );
};

export default App;
