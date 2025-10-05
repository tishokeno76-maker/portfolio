import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Linkedin,
  Instagram,
  Facebook,
} from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    business: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <section
      id="contact"
      className="py-24"
      style={{ backgroundColor: "mintcream", color: "darkslategray" }}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <h2
            className="text-4xl md:text-5xl font-extrabold mb-6"
            style={{ color: "firebrick" }}
          >
            Let's Work Together
          </h2>
          <p
            className="mt-4 text-lg max-w-2xl mx-auto font-bold mb-6"
            style={{ color: "darkslategray" }}
          >
            We are offering special discounts for our services this month.
            <br />
            Ready to level up your business with our help? Contact us right away!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <div
            className="p-10 rounded-2xl shadow-xl border transition"
            style={{ backgroundColor: "white", color: "darkslategray", borderColor: "#ccc" }}
          >
            <h3 className="text-2xl font-semibold mb-8" style={{ color: "steelblue" }}>
              Send us a message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              {["name", "email", "business"].map((field) => (
                <div key={field}>
                  <label
                    htmlFor={field}
                    className="block text-sm font-medium mb-2"
                    style={{ color: "darkslategray" }}
                  >
                    {field === "name"
                      ? "Full Name"
                      : field === "email"
                      ? "Email Address"
                      : "Business Name"}
                  </label>
                  <input
                    type={field === "email" ? "email" : "text"}
                    id={field}
                    name={field}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border rounded-lg bg-gray-50 text-darkslategray placeholder-gray-400 focus:ring-2 focus:ring-steelblue focus:border-steelblue transition"
                    required={field !== "business"}
                  />
                </div>
              ))}

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium mb-2"
                  style={{ color: "darkslategray" }}
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full px-4 py-3 border rounded-lg bg-gray-50 text-darkslategray placeholder-gray-400 focus:ring-2 focus:ring-steelblue focus:border-steelblue transition"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-steelblue hover:bg-firebrick text-white py-4 px-6 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <Send className="h-5 w-5" />
                <span>Send Message</span>
              </button>
            </form>
          </div>

          {/* Contact Info + Socials */}
          <div className="space-y-12">
            {/* Contact Info */}
            <div className="space-y-6">
              {[
                { icon: Mail, title: "Email", value: "tekdigitascompany@gmail.com" },
                { icon: Phone, title: "Phone", value: "+2519-8020-1818" },
                { icon: MapPin, title: "Location", value: "Addis Ababa, Ethiopia" },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-center space-x-4 p-5 rounded-xl border transition hover:shadow-md"
                  style={{ backgroundColor: "white", borderColor: "#ccc" }}
                >
                  <div
                    className="inline-flex items-center justify-center w-12 h-12 rounded-lg"
                    style={{ backgroundColor: "steelblue", color: "white" }}
                  >
                    <item.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold" style={{ color: "darkslategray" }}>{item.title}</div>
                    <div style={{ color: "darkslategray" }}>{item.value}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4" style={{ color: "darkslategray" }}>
                Connect with us
              </h4>
              <div className="flex space-x-4">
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
                    className="inline-flex items-center justify-center w-12 h-12 rounded-lg border transition group"
                    style={{ backgroundColor: "white", borderColor: "#ccc" }}
                  >
                    <Icon className="h-6 w-6 text-darkslategray group-hover:text-white" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
