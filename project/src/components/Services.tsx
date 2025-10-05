import React from 'react';
import { Search, Share2, Palette, Target, PenTool, ArrowRight } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Search,
      title: 'Search Engine Optimisation (SEO)',
      description: 'Boost visibility and attract the right audience through advanced SEO techniques. We optimize your website\'s technical performance, create compelling content, and build authoritative backlinks to improve your search rankings.',
      features: ['Technical SEO Audits', 'Keyword Research & Strategy', 'Content Optimization', 'Link Building']
    },
    {
      icon: Share2,
      title: 'Social Media Marketing',
      description: 'Build communities, increase engagement, and grow brand awareness with data-driven campaigns across all major social platforms.',
      features: ['Strategy Development', 'Content Creation', 'Community Management', 'Social Advertising']
    },
    {
      icon: Palette,
      title: 'Branding & Creative Design',
      description: 'Develop unique brand identities that capture attention and inspire trust. From logos to complete brand systems, we create memorable visual experiences.',
      features: ['Brand Strategy', 'Logo Design', 'Brand Guidelines', 'Marketing Materials']
    },
    {
      icon: Target,
      title: 'Pay-Per-Click Advertising (PPC)',
      description: 'Maximise ROI with highly targeted ad campaigns across Google, Facebook, and more. We create, optimize, and manage campaigns that convert.',
      features: ['Campaign Setup', 'Ad Creative Design', 'Bid Management', 'Performance Tracking']
    },
    {
      icon: PenTool,
      title: 'Content Marketing',
      description: 'From blogs to video strategies, we craft compelling content that converts audiences into loyal customers and builds lasting relationships.',
      features: ['Content Strategy', 'Blog Writing', 'Video Production', 'Email Marketing']
    }
  ];

  return (
    <section id="services" className="py-20" style={{ backgroundColor: 'mintcream', color: 'darkslategray' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: 'firebrick' }}>
            Our <span style={{ color: 'steelblue' }}>Services</span>
          </h2>
          <p className="text-xl max-w-3xl mx-auto font-bold" style={{ color: 'darkslategray' }}>
            Comprehensive digital marketing solutions designed to drive growth and deliver measurable results
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden group"
              style={{ backgroundColor: 'white', color: 'darkslategray' }}
            >
              <div className="p-8">
                <div className="flex items-center mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-steelblue to-firebrick rounded-2xl group-hover:from-firebrick group-hover:to-steelblue transition-all duration-300">
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold ml-4" style={{ color: 'firebrick' }}>{service.title}</h3>
                </div>

                <p className="text-lg leading-relaxed mb-6" style={{ color: 'darkslategray' }}>
                  {service.description}
                </p>

                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center" style={{ color: 'darkslategray' }}>
                      <ArrowRight className="h-4 w-4 text-steelblue mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button className="w-full bg-gradient-to-r from-steelblue to-firebrick hover:from-firebrick hover:to-steelblue text-white py-3 px-6 rounded-full font-semibold transition-all duration-300 transform hover:scale-105">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
