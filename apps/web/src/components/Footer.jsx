
import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';

function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground border-t border-secondary-foreground/10">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          
          <div className="lg:col-span-4 space-y-6">
            <div>
              <h3 className="text-2xl font-bold tracking-tight text-secondary-foreground">Rajlakshi Allan</h3>
              <p className="text-sm font-medium text-primary-foreground/70 tracking-widest uppercase mt-1">Clinic</p>
            </div>
            <p className="text-sm leading-relaxed text-secondary-foreground/80 max-w-sm">
              Soothing soul, healing life... Delivering excellence in healthcare through modern infrastructure and compassionate patient care.
            </p>
            <div className="flex items-center space-x-4 pt-2">
              <a href="https://wa.me/9181911324" target="_blank" rel="noopener noreferrer" className="h-10 w-10 rounded-full bg-[#25D366] flex items-center justify-center text-white hover:bg-[#20bd5a] transition-colors shadow-sm" aria-label="WhatsApp">
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 lg:col-start-6">
            <span className="font-semibold mb-6 block text-sm tracking-wider uppercase text-secondary-foreground/90">Services</span>
            <ul className="space-y-3 text-sm">
              <li><Link to="/services" className="text-secondary-foreground/70 hover:text-white transition-colors">Nephrology Care</Link></li>
              <li><Link to="/diagnostics" className="text-secondary-foreground/70 hover:text-white transition-colors">Diagnostics (Neuberg Anand)</Link></li>
              <li><Link to="/services" className="text-secondary-foreground/70 hover:text-white transition-colors">General Consultation</Link></li>
              <li><Link to="/services" className="text-secondary-foreground/70 hover:text-white transition-colors">Preventive Health</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <span className="font-semibold mb-6 block text-sm tracking-wider uppercase text-secondary-foreground/90">Quick Links</span>
            <ul className="space-y-3 text-sm">
              <li><Link to="/team" className="text-secondary-foreground/70 hover:text-white transition-colors">Clinic Capabilities</Link></li>
              <li><Link to="/resources" className="text-secondary-foreground/70 hover:text-white transition-colors">Patient Resources</Link></li>
              <li><Link to="/contact" className="text-secondary-foreground/70 hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link to="/contact" className="text-secondary-foreground/70 hover:text-white transition-colors">Book Appointment</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <span className="font-semibold mb-6 block text-sm tracking-wider uppercase text-secondary-foreground/90">Contact Information</span>
            <ul className="space-y-4 text-sm text-secondary-foreground/80">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 mt-0.5 text-primary-foreground/60 flex-shrink-0" />
                <span>Ganeshguri, Guwahati, Assam - 781005</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary-foreground/60 flex-shrink-0" />
                <a href="tel:9181911324" className="hover:text-white transition-colors">9181911324</a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary-foreground/60 flex-shrink-0" />
                <a href="mailto:Rajlakshiallanclinic@gmail.com" className="hover:text-white transition-colors">Rajlakshiallanclinic@gmail.com</a>
              </li>
              <li className="flex items-start space-x-3">
                <Clock className="h-5 w-5 mt-0.5 text-primary-foreground/60 flex-shrink-0" />
                <div>
                  <p className="mb-1">Operating Hours:</p>
                  <p className="font-medium text-white">8:00 AM to 9:30 PM</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-sm text-secondary-foreground/60">
            © {new Date().getFullYear()} Rajlakshi Allan Clinic. All rights reserved.
          </p>
          <div className="flex items-center space-x-6">
            <a href="/contact" className="text-sm text-secondary-foreground/60 hover:text-white transition-colors">Privacy Policy</a>
            <a href="/contact" className="text-sm text-secondary-foreground/60 hover:text-white transition-colors">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
