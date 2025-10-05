import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ServiceOverview from './components/ServiceOverview';
// import WhyChooseUs from './components/WhyChooseUs';
// import Testimonials from './components/Testimonials';
import About from './components/About';
import Servics from './components/Services';
import CaseStudies from './components/CaseStudies';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#0A1F3C] text-white [&>*]:bg-transparent">
      <Header />
      <main className=" [&>*]:bg-transparent">
        <Hero />
        <ServiceOverview />
        {/* <WhyChooseUs />/ */}
        {/* <Testimonials /> */}
      
        {/* <Services /> */}
        <CaseStudies />
          <About />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
