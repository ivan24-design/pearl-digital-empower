import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, MessageCircle, Globe, Share2 } from 'lucide-react';

const footerLinks = {
  services: [
    { name: 'Networking', href: '/services' },
    { name: 'Web Design', href: '/services' },
    { name: 'System Dev', href: '/services' },
    { name: 'CCTV Installation', href: '/services' },
    { name: 'ICT Consultancy', href: '/services' },
  ],
  courses: [
    { name: 'Computer Basics', href: '/courses' },
    { name: 'Graphic Design', href: '/courses' },
    { name: 'Web Development', href: '/courses' },
    { name: 'Cyber Security', href: '/courses' },
    { name: 'Networking CCNA', href: '/courses' },
  ],
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Careers', href: '/careers' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
    { name: 'Cookie Policy', href: '#' },
  ]
};

export const Footer = () => {
  return (
    <footer className="bg-black text-white pt-16 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center font-bold text-black text-xl">P</div>
              <div className="flex flex-col">
                <span className="font-bold text-lg leading-none">PEARL</span>
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Technologies</span>
              </div>
            </Link>
            <p className="text-gray-400 mb-6 max-w-sm">
              Empowering Uganda Digitally through innovative technology solutions. Leading IT company based in Jinja City.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-black transition-colors">
                <Globe size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-black transition-colors">
                <Share2 size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-black transition-colors">
                <Globe size={20} />
              </a>
              <a href="https://wa.me/256741403372" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-black transition-colors">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Services</h4>
            <ul className="space-y-4">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="text-gray-400 hover:text-primary transition-colors">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Courses</h4>
            <ul className="space-y-4">
              {footerLinks.courses.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="text-gray-400 hover:text-primary transition-colors">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-gray-400">
                <MapPin className="text-primary shrink-0" size={20} />
                <span>Jinja City, Uganda</span>
              </li>
              <li className="flex gap-3 text-gray-400">
                <Phone className="text-primary shrink-0" size={20} />
                <span>+256 741 403 372</span>
              </li>
              <li className="flex gap-3 text-gray-400">
                <Mail className="text-primary shrink-0" size={20} />
                <span className="break-all">ivanbrotherkenneth@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-sm">
          <p>© 2026 Pearl Technologies Limited. All Rights Reserved.</p>
          <div className="flex gap-6">
            {footerLinks.legal.map((link) => (
              <a key={link.name} href={link.href} className="hover:text-primary transition-colors">{link.name}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
