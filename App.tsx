
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Skills from './components/Skills';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-dark-bg font-sans">
      <Header />
      <main>
        <Hero />
        <Services />
        <Skills />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
