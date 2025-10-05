import React from 'react';
import { TrendingUp, Users, DollarSign } from 'lucide-react';

const CaseStudies = () => {
  const caseStudies = [
    {
      title: 'Social Media Management',
      client: 'We specialize in a synergistic approach, offering a range of full-service digital marketing solutions and integrated agency services that span your entire customer journey. We are a one-stop shop for digital marketing, offering integrated solutions from start to finish that support your entire customer journey.',
      image: 'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&dpr=1',
      category: 'Social Media',
      icon: Users
    },
    {
      title: 'Website Development',
      client: 'A company website is one of the places on the internet where a brand’s message can be distributed free from distortion and distraction. With this in mind, Digital Construct provides web development services from the ground up for clients to tell the brand’s unique stories.',
      image: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&dpr=1',
      category: 'Web Design',
      icon: TrendingUp
    },
    {
      title: 'Full Branding Solutions',
      client: 'We specialize in a synergistic approach, offering a range of full-service digital marketing solutions and integrated agency services that span your entire customer journey. We are a one-stop shop for digital marketing, offering integrated solutions from start to finish that support your entire customer journey.',
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&dpr=1',
      category: 'Branding',
      icon: DollarSign
    },
  ];

  return (
    <section
      id="other-service"
      className="py-20"
      style={{ backgroundColor: 'mintcream', color: 'darkslategray' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: 'firebrick' }}>
            Other <span style={{ color: 'steelblue' }}>Service</span>
          </h2>
          <p className="text-xl max-w-3xl mx-auto font-bold" style={{ color: 'darkslategray' }}>
            Explore additional ways we help businesses thrive in the digital space
          </p>
        </div>

        {/* Case Study Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {caseStudies.map((study, index) => (
            <div
              key={index}
              className="rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden group"
              style={{ backgroundColor: 'white', color: 'darkslategray' }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={study.image}
                  alt={study.title}
                  className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
                  style={{ borderRadius: '12px', opacity: 0.95 }}
                />
                <div className="absolute top-4 left-4 flex items-center space-x-2">
                  <div className="w-10 h-10 flex items-center justify-center rounded-full" style={{ backgroundColor: 'steelblue', color: 'white' }}>
                    <study.icon className="h-6 w-6 text-white" />
                  </div>
                  <span className="px-3 py-1 rounded-full text-sm font-medium" style={{ backgroundColor: 'steelblue', color: 'white' }}>
                    {study.category}
                  </span>
                </div>
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-bold mb-3" style={{ color: 'firebrick' }}>
                  {study.title}
                </h3>
                <p className="text-darkslategray font-semibold mb-6">
                  {study.client}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;