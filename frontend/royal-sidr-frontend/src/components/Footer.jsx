import React from 'react';
import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    products: [
      { name: 'Premium Sidr Honey 500g', href: '#' },
      { name: 'Royal Sidr Honey 1kg', href: '#' },
      { name: 'Organic Sidr Honey 250g', href: '#' },
      { name: 'Gift Sets', href: '#' },
    ],
    company: [
      { name: 'About Us', href: '#about' },
      { name: 'Our Story', href: '#story' },
      { name: 'Quality Assurance', href: '#quality' },
      { name: 'Certifications', href: '#certifications' },
    ],
    support: [
      { name: 'Contact Us', href: '#contact' },
      { name: 'Shipping Info', href: '#shipping' },
      { name: 'Returns & Refunds', href: '#returns' },
      { name: 'FAQ', href: '#faq' },
    ],
    legal: [
      { name: 'Privacy Policy', href: '#privacy' },
      { name: 'Terms of Service', href: '#terms' },
      { name: 'Shipping Policy', href: '#shipping-policy' },
      { name: 'Refund Policy', href: '#refund-policy' },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: 'https://facebook.com/royalsidr', name: 'Facebook' },
    { icon: Instagram, href: 'https://instagram.com/royalsidr', name: 'Instagram' },
    { icon: Twitter, href: 'https://twitter.com/royalsidr', name: 'Twitter' },
    { icon: Youtube, href: 'https://youtube.com/@royalsidr', name: 'YouTube' },
  ];

  return (
    <footer className="bg-foreground text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 honey-gradient rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">RS</span>
              </div>
              <div>
                <h3 className="text-xl font-bold font-serif">Royal Sidr</h3>
                <p className="text-sm text-white/70">Pure Honey</p>
              </div>
            </div>
            
            <p className="text-white/80 mb-6 leading-relaxed">
              Premium quality Sidr honey sourced directly from Pakistan's pristine valleys. 
              100% pure, natural, and organic honey for your health and wellness.
            </p>
            
            {/* Contact info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-primary" />
                <span className="text-sm text-white/80">Pakistan</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-primary" />
                <span className="text-sm text-white/80">+92-318-0539694</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-primary" />
                <span className="text-sm text-white/80">royalsidrh@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Products</h4>
            <ul className="space-y-2">
              {footerLinks.products.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href} 
                    className="text-white/70 hover:text-primary transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href} 
                    className="text-white/70 hover:text-primary transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href} 
                    className="text-white/70 hover:text-primary transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              {footerLinks.legal.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href} 
                    className="text-white/70 hover:text-primary transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter signup */}
        <div className="mt-12 pt-8 border-t border-white/20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h4 className="text-xl font-semibold mb-2">Stay Updated</h4>
              <p className="text-white/70">
                Subscribe to our newsletter for exclusive offers, health tips, and product updates.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <input 
                type="email" 
                placeholder="Enter your email address"
                className="flex-1 px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <button className="px-6 py-2 honey-gradient rounded-lg font-semibold text-white hover:shadow-lg transition-shadow duration-200">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="mt-12 pt-8 border-t border-white/20">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            {/* Copyright */}
            <div className="text-white/70 text-sm">
              © {currentYear} Royal Sidr Honey. All rights reserved.
            </div>

            {/* Social links */}
            <div className="flex items-center space-x-4">
              <span className="text-white/70 text-sm">Follow us:</span>
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors duration-200"
                    aria-label={social.name}
                  >
                    <IconComponent className="w-4 h-4" />
                  </a>
                );
              })}
            </div>

            {/* Payment methods */}
            <div className="flex items-center space-x-2">
              <span className="text-white/70 text-sm">We accept:</span>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-5 bg-white/10 rounded flex items-center justify-center">
                  <span className="text-xs text-white/70">COD</span>
                </div>
                <div className="w-8 h-5 bg-white/10 rounded flex items-center justify-center">
                  <span className="text-xs text-white/70">💳</span>
                </div>
                <div className="w-8 h-5 bg-white/10 rounded flex items-center justify-center">
                  <span className="text-xs text-white/70">🏦</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

