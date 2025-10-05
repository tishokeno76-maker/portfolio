import React from "react";
import { Linkedin, Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";
import Logo from "./Logo"; // Optional logo component

const Footer = () => {
  return (
    <footer className="bg-[#1237a1] text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-6 text-lg leading-relaxed max-w-xl font-bold">
              Intero Digital is a globally acclaimed digital marketing agency that helps businesses fulfill their potential by leveraging integrated digital marketing solutions executed by top industry talent..
            </p>
          <div className="flex space-x-4 mt-6">
  {[
   { Icon: Linkedin, url: "https://www.linkedin.com/in/tek-digitals-communication-148234384" },
    { Icon: Instagram, url: "https://www.instagram.com/tek.digitals?igsh=bzc2dWJremFnaDJr" },
    { Icon: Facebook, url: "https://www.facebook.com/profile.php?id=61564196005047&mibextid=ZbWKwL" },
  ].map(({ Icon, url }, idx) => (
    <a
      key={idx}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white text-[#1237a1] hover:bg-lightblue-500 hover:text-white transition-all duration-300"
    >
      <Icon className="h-6 w-6" />
    </a>
  ))}
</div>

          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-6">Links</h4>
            <ul className="space-y-3 text-base font-bold">
              {["About Us", "Services", "Case Studies", "Insights", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase().replace(" ", "-")}`}
                      className="text-white hover:text-blue-300 transition"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xl font-bold mb-6">Services</h4>
            <ul className="space-y-3 text-base font-bold">
              {[
                "SEO",
                "Social Media Marketing",
                "Branding & Design",
                "PPC Advertising",
                "Content Marketing",
              ].map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-white hover:text-blue-300 transition"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className="border-t border-blue-300/30 mt-12 pt-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm md:text-base font-bold">
            <div className="flex items-center space-x-3">
              <Mail className="h-5 w-5 text-blue-300" />
              <span>info@tekdigitascompany.com</span>
            </div>
            <div className="flex items-center space-x-3">
              <Phone className="h-5 w-5 text-blue-300" />
              <span>+251 9 80 20 18 18</span>
            </div>
            <div className="flex items-center space-x-3">
              <MapPin className="h-5 w-5 text-blue-300" />
              <span>Addis Ababa, Ethiopia</span>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-blue-300/30 mt-8 pt-6 text-center text-sm md:text-base font-bold">
          <p>© 2025 Tek Digitals. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
