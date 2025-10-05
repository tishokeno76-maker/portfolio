import React from 'react';

const About = () => {
  return (
    <section
      id="about"
      className="py-20"
      style={{ backgroundColor: 'mintcream', color: 'darkslategray' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left Content */}
          <div>
            <h2
              className="text-4xl md:text-5xl font-bold mb-6"
              style={{ color: 'firebrick' }}
            >
              About <span style={{ color: 'steelblue' }}>Tek Digitals</span>
            </h2>

            <p className="text-lg mb-8 leading-relaxed" style={{ color: 'darkslategray' }}>
              We help businesses grow using social media and digital marketing.
            </p>

            <div className="space-y-6">
              <div className="border-l-4 pl-6" style={{ borderColor: 'steelblue' }}>
                <h3 className="text-2xl font-bold mb-2" style={{ color: 'firebrick' }}>
  Mission
</h3>
<p className="text-lg font-bold" style={{ color: 'darkslategray' }}>
  Our digital agency boosts your business on social media, connecting you with potential customers in a friendly way.
</p>

              </div>

              <div className="border-l-4 pl-6" style={{ borderColor: 'steelblue' }}>
               <h3 className="text-2xl font-bold mb-2" style={{ color: 'firebrick' }}>
  Vision
</h3>
<p className="text-lg font-bold" style={{ color: 'darkslategray' }}>
  To be the trusted partner for brands that want to stand out online.
</p>

              </div>
            </div>
          </div>

          {/* Right Content - Image + Name + Title + Text */}
          <div className="flex flex-col items-center">
            {/* Image + Name + Title */}
            <div className="flex flex-col items-center mb-6">
              <img
                src="/image/bbb.jpg" // place your local image in /public/image/
                alt="About Tek Digitals"
                className="w-64 h-64 rounded-full shadow-lg object-cover"
              />
             <div>
  <h3 className="mt-4 text-xl font-bold text-darkslategray">
    Bilisa Keno
  </h3>
  <p className="text-md text-gray-600 font-bold">
    Founder and CEO of Tek Digitals
  </p>
</div>

            </div>

            {/* Text below the image */}
            <p className="text-lg leading-relaxed" style={{ color: 'darkslategray', whiteSpace: 'pre-line' }}>
              Updated 13, July 2025{"\n\n"}
              Dear businesses. <br /><br />
              Building a business is hard and tiresome, especially when all the money spent on advertising seems not to work.{"\n\n"}
              Don't you worry, we understand you. We have helped different businesses like yours who were having trouble advertising with digital marketing.{"\n\n"}
              We use social media platforms to advertise your business where your potential customers spend their time the most.{"\n\n"}
              So what are you waiting for? <br />
              Let's work together. <br />
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
