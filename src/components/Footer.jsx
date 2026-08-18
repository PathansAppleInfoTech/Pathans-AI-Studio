import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
function Footer() {
  const currentYear = new Date().getFullYear();
  return <footer className="bg-card text-card-foreground border-t border-border/40">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="space-y-4">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative flex-shrink-0">
              <img
                src="https://res.cloudinary.com/dnnymsu7u/image/upload/v1775207520/logo_v1b5pr.png"
                alt="Pathans AI Studio Logo"
                className="h-10 w-10 rounded-full object-cover transition-transform duration-200 group-hover:scale-110"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold text-foreground">Pathans AI Studio</span>
              <span className="text-xs text-muted-foreground">By Pathans Apple Info Tech</span>
            </div>
          </Link>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Transform your ideas into stunning AI-powered videos. Professional quality, affordable pricing, lightning-fast delivery.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold mb-4">Quick links</h3>
          <ul className="space-y-2">
            <li>
              <Link to="/services" className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">
                Services
              </Link>
            </li>
            <li>
              <Link to="/industries" className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">
                Industries
              </Link>
            </li>
            <li>
              <Link to="/portfolio" className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">
                Portfolio
              </Link>
            </li>
            <li>
              <Link to="/pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">
                Pricing
              </Link>
            </li>
            <li>
              <Link to="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">
                About
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold mb-4">Contact</h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-2 text-sm text-muted-foreground">
              <Mail className="h-4 w-4 mt-0.5 text-primary" />
              <span>info@pathansapple.com</span>
            </li>
            <li className="flex items-start gap-2 text-sm text-muted-foreground">
              <Phone className="h-4 w-4 mt-0.5 text-primary" />
              <span>+91 790 7704 987</span>
            </li>
            <li className="flex items-start gap-2 text-sm text-muted-foreground">
              <MapPin className="h-6 w-6 mt-0.5 text-primary" />
              <span>AMC 19/305, 1st Floor, Kalarikkal Jn, Kaichoondi, Alappuzha, Kerala 688013</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold mb-4">Follow us</h3>
          <div className="flex gap-3">
            <a href="#" className="p-2 rounded-md bg-muted hover:bg-primary hover:text-primary-foreground transition-all duration-200" aria-label="Facebook">
              <Facebook className="h-4 w-4" />
            </a>
            <a href="#" className="p-2 rounded-md bg-muted hover:bg-primary hover:text-primary-foreground transition-all duration-200" aria-label="Twitter">
              <Twitter className="h-4 w-4" />
            </a>
            <a href="#" className="p-2 rounded-md bg-muted hover:bg-primary hover:text-primary-foreground transition-all duration-200" aria-label="LinkedIn">
              <Linkedin className="h-4 w-4" />
            </a>
            <a href="#" className="p-2 rounded-md bg-muted hover:bg-primary hover:text-primary-foreground transition-all duration-200" aria-label="Instagram">
              <Instagram className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-border/40 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="text-sm text-muted-foreground">
          © {currentYear} Pathans AI Studio. All rights reserved.
        </p>
        <div className="flex gap-6">
          <Link to="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">
            Privacy Policy
          </Link>
          <Link to="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">
            Terms of Service
          </Link>
        </div>
      </div>
    </div>
  </footer>;
}
export default Footer;