import React from "react";
import { Brain, Phone, Mail, MapPin, Shield, Heart } from "lucide-react";

const Footer = () => {


  const footerSections = {
    services: {
      title: "Services",
      links: [
        { name: "Mental Health Screening", href: "/screening" },
        { name: "Therapeutic Resources", href: "/therapy" },
        { name: "Professional Support", href: "/professionals" },
        { name: "Crisis Support", href: "/crisis" },
        { name: "Group Therapy", href: "/group-therapy" },
      ],
    },
    resources: {
      title: "Resources",
      links: [
        { name: "Help Center", href: "/help" },
        { name: "Mental Health Articles", href: "/articles" },
        { name: "Self-Assessment Tools", href: "/tools" },
        { name: "Webinars", href: "/webinars" },
        { name: "Community Forum", href: "/forum" },
      ],
    },
    company: {
      title: "Company",
      links: [
        { name: "About Us", href: "/about" },
        { name: "Our Team", href: "/team" },
        { name: "Careers", href: "/careers" },
        { name: "Press", href: "/press" },
        { name: "Blog", href: "/blog" },
      ],
    },
    legal: {
      title: "Legal",
      links: [
        { name: "Privacy Policy", href: "/privacy" },
        { name: "Terms of Service", href: "/terms" },
        { name: "HIPAA Compliance", href: "/hipaa" },
        { name: "Cookie Policy", href: "/cookies" },
        { name: "Accessibility", href: "/accessibility" },
      ],
    },
  };

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Brain className="h-6 w-6 text-white" />
              </div>
              <div className="ml-3">
                <h2 className="text-xl font-bold">MindCare</h2>
                <p className="text-xs text-gray-400">Digital Psychology</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Professional mental health support accessible to everyone, everywhere.
              We combine evidence-based treatments with cutting-edge technology.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center">
                <Phone className="h-5 w-5 text-blue-400 mr-3" />
                <span className="text-gray-300">1-800-Sukoon JK</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-5 w-5 text-blue-400 mr-3" />
                <span className="text-gray-300">support@mindcare.com</span>
              </div>
              <div className="flex items-start">
                <MapPin className="h-5 w-5 text-blue-400 mr-3 mt-0.5" />
                <span className="text-gray-300">
                  123 Wellness Ave<br />Healthcare City, HC 12345
                </span>
              </div>
            </div>
          </div>

          Footer Links
          {Object.entries(footerSections).map(([key, section]) => (
            <div key={key}>
              <h3 className="text-lg font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Emergency Section */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="bg-red-900/20 border border-red-800/30 rounded-lg p-6">
            <div className="flex items-center mb-3">
              <Phone className="h-6 w-6 text-red-400 mr-3" />
              <h3 className="text-xl font-semibold text-red-400">Crisis Support</h3>
            </div>
            <p className="text-gray-300 mb-4">
              If you're experiencing a mental health emergency or having thoughts of self-harm:
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-red-400 mb-1">988</p>
                <p className="text-sm text-gray-300">Suicide & Crisis Lifeline</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-red-400 mb-1">911</p>
                <p className="text-sm text-gray-300">Emergency Services</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-red-400 mb-1">24/7</p>
                <p className="text-sm text-gray-300">Crisis Chat Available</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              <p> 2025 Sukoon JK. All rights reserved.</p>
              <p className="mt-1">Licensed healthcare platform - Privacy protected by HIPAA</p>
            </div>

            {/* Certifications */}
            <div className="flex items-center space-x-6">
              <div className="flex items-center">
                <Shield className="h-5 w-5 text-green-400 mr-2" />
                <span className="text-sm text-gray-400">HIPAA Compliant</span>
              </div>
              <div className="flex items-center">
                <Heart className="h-5 w-5 text-red-400 mr-2" />
                <span className="text-sm text-gray-400">APA Approved</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
