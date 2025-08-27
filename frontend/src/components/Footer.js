import React from 'react';
import { Facebook, Twitter, Instagram } from 'lucide-react';

const Footer = () => {
  const footerSections = [
    {
      title: 'Discover Deliveroo',
      links: [
        'Investors',
        'About us',
        'Takeaway',
        'More',
        'Newsroom',
        'Engineering blog',
        'Design blog',
        'Gift Cards',
        'Deliveroo Students',
        'Careers',
        'Restaurant signup',
        'Become a rider'
      ]
    },
    {
      title: 'Legal',
      links: [
        { text: 'Terms and conditions', isHighlighted: true },
        { text: 'Privacy', isHighlighted: false },
        { text: 'Cookies', isHighlighted: false },
        { text: 'Modern Slavery Statement', isHighlighted: false },
        { text: 'Tax Strategy', isHighlighted: false },
        { text: 'Section 172 Statement', isHighlighted: false },
        { text: 'Public Authority Requests', isHighlighted: false }
      ]
    },
    {
      title: 'Help',
      links: [
        'Contact',
        'FAQs',
        'Cuisines',
        'Brands'
      ]
    },
    {
      title: 'Take Deliveroo with you',
      links: [],
      isAppSection: true
    }
  ];

  return (
    <footer className="bg-gray-800 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="text-white font-semibold text-lg mb-4">
                {section.title}
              </h3>
              
              {section.isAppSection ? (
                <div className="space-y-3">
                  {/* App Store Button */}
                  <button className="w-full bg-black text-white py-3 px-4 rounded-lg flex items-center justify-center space-x-2 hover:bg-gray-900 transition-colors">
                    <div className="w-6 h-6 bg-white rounded flex items-center justify-center">
                      <span className="text-black text-xs font-bold">A</span>
                    </div>
                    <div className="text-left">
                      <div className="text-xs">Download on the</div>
                      <div className="text-sm font-semibold">App Store</div>
                    </div>
                  </button>
                  
                  {/* Google Play Button */}
                  <button className="w-full bg-black text-white py-3 px-4 rounded-lg flex items-center justify-center space-x-2 hover:bg-gray-900 transition-colors">
                    <div className="w-6 h-6 bg-gradient-to-br from-blue-500 via-green-500 to-yellow-500 rounded flex items-center justify-center">
                      <div className="w-3 h-3 bg-white rounded-sm"></div>
                    </div>
                    <div className="text-left">
                      <div className="text-xs">GET IT ON</div>
                      <div className="text-sm font-semibold">Google Play</div>
                    </div>
                  </button>
                </div>
              ) : (
                <ul className="space-y-2">
                  {section.links.map((link, linkIndex) => {
                    const linkText = typeof link === 'string' ? link : link.text;
                    const isHighlighted = typeof link === 'object' ? link.isHighlighted : false;
                    
                    return (
                      <li key={linkIndex}>
                        <a
                          href="#"
                          className={`text-sm hover:text-white transition-colors ${
                            isHighlighted ? 'text-deliveroo-400' : 'text-gray-400'
                          }`}
                        >
                          {linkText}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            {/* Social Media Icons */}
            <div className="flex space-x-4 mb-4 md:mb-0">
              <a
                href="#"
                className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center hover:bg-gray-600 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>

            {/* Copyright */}
            <div className="text-sm text-gray-400">
              © 2025 Deliveroo
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
