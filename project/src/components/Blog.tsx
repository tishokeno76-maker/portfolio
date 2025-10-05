import React, { useState } from 'react';

const Partners = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const partners = [
    { name: 'Partner 1', logo: '/image/images 1.png', category: 'Real Estate' },
    { name: 'Partner 2', logo: '/image/images 2.jpeg', category: 'Real Estate' },
    { name: 'Partner 3', logo: '/image/images 3.jpeg', category: 'Real Estate' },
    { name: 'Partner 4', logo: '/image/images 4.png', category: 'Real Estate' },
    { name: 'Partner 5', logo: '/gift.jpeg', category: 'Real Estate' },
    { name: 'Partner 6', logo: '/image/jj.png', category: 'Real Estate' },
    { name: 'Partner 7', logo: '/image/tw.jpg', category: 'Consultancy' },
    { name: 'Partner 8', logo: '/images 6.jpeg', category: 'Real Estate' },
    { name: 'Partner 1', logo: '/image/images 1.png', category: 'Real Estate' },
  ];

  const filteredPartners =
    activeCategory === 'All'
      ? partners
      : partners.filter((p) => p.category === activeCategory);

  return (
    <section
      id="partners"
      className="py-20"
      style={{ backgroundColor: 'mintcream', color: 'darkslategray', fontFamily: 'Inter, sans-serif' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2
            className="text-4xl md:text-5xl font-bold mb-6"
            style={{ color: 'firebrick' }}
          >
            Our Partners
          </h2>
          <p className="text-xl max-w-3xl mx-auto font-medium" style={{ color: 'darkslategray' }}>
            We’re proud to have worked with these amazing brands.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex justify-center mb-12 space-x-4">
          {['All', 'Real Estate', 'Consultancy'].map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full font-semibold transition-all duration-300`}
              style={
                activeCategory === category
                  ? { backgroundColor: 'steelblue', color: 'white' }
                  : { backgroundColor: 'white', color: 'darkslategray', border: '1px solid #ccc' }
              }
            >
              {category}
            </button>
          ))}
        </div>

        {/* Partner Logos Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-12 items-center justify-items-center">
          {filteredPartners.map((partner, index) => (
            <div
              key={index}
              className="flex items-center justify-center p-6 transition-transform duration-300 hover:scale-110"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="w-60 h-36 object-contain rounded-lg shadow-lg"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;
