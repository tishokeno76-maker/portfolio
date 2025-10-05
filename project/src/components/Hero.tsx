import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import heroBg from '../assets/backgound.jpg'; // ensure the image exists in /src/assets

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* Dark Overlay for readability */}
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            For The Growth
            <br />
            Of Your Business
          </h1>

          <p className="text-xl md:text-2xl text-white mb-10 max-w-3xl mx-auto leading-relaxed font-bold">
  Tailored digital marketing solutions, trusted by Ethiopia’s top businesses.
</p>


          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#contact"
              className="border-2 border-white hover:bg-white hover:text-blue-800 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
            >
              <Play className="h-5 w-5" />
              Let's Work
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="animate-bounce">
          <div className="w-1 h-8 bg-white opacity-50 rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
