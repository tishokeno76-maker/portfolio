import React from 'react';
import { Facebook, Share2, Video, Target, PenTool } from 'lucide-react';

const ServiceOverview = () => {
  const services = [
    { icon: Facebook, title: 'Facebook Ads', description: 'Advertising with Facebook to reach your ideal audience.', color: '#1877F2' },
    { icon: Share2, title: 'Social Media Marketing', description: 'Promotion through multiple social media channels.', color: '#1DA1F2' },
    { icon: PenTool, title: 'Google Ads', description: 'Advertising with Google Ads.', color: '#10B981' },
    { icon: Target, title: 'Augmented Reality', description: 'AR can be a powerful tool for digital marketing, providing unique opportunities to engage with consumers in new and innovative ways. As technology continues to evolve, digital marketing keeps up to ensure efficiency.', color: '#F59E0B' },
    { icon: Video, title: 'Creative Video Production', description: 'An effective way to engage with your audience and promote your brand through high-quality digital content.', color: '#FF0000' },
  ];

  return (
    <section
      id="what-we-do"
      className="py-20"
      style={{ backgroundColor: 'mintcream', color: 'darkslategray' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2
            className="text-4xl md:text-5xl font-bold mb-6"
            style={{ color: 'firebrick' }}
          >
            What <span style={{ color: 'steelblue' }}>We do</span>
          </h2>
          <p className="text-xl max-w-3xl mx-auto font-bold" style={{ color: 'darkslategray' }}>
            Delivering a wide range of services designed to meet our clients’ goals.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={index}
                className="text-center group hover:transform hover:scale-105 transition-all duration-300"
              >
                <div
                  className="p-8 rounded-3xl shadow-lg group-hover:shadow-2xl transition-all duration-300"
                  style={{ backgroundColor: 'white', color: 'darkslategray' }}
                >
                  <div
                    className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-6 transition-all duration-300"
                    style={{
                      backgroundColor: service.color,
                      color: 'white'
                    }}
                  >
                    <IconComponent
                      className="h-8 w-8"
                      style={{ color: 'white' }}
                    />
                  </div>
                  <h3 className="text-xl font-bold mb-3" style={{ color: 'firebrick' }}>{service.title}</h3>
                  <p className="font-bold text-sm" style={{ color: 'darkslategray' }}>{service.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServiceOverview;
