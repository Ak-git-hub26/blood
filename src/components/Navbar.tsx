import { Link, useNavigate } from 'react-router-dom';
import { Droplet, Menu, X } from 'lucide-react';
import { useState } from 'react';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  // Mock auth state for UI
  const isAuthenticated = false;

  const navLinks = [
    { name: 'Hospitals', path: '/hospitals' },
    { name: 'Dashboard', path: '/dashboard' },
  ];

  return (
    <nav className="bg-white shadow-sm border-b border-border-light sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <Droplet className="h-8 w-8 text-primary" fill="currentColor" />
              <span className="font-bold text-xl text-primary">Rakt</span>
            </Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-text-muted hover:text-primary transition-colors font-medium"
              >
                {link.name}
              </Link>
            ))}
            {isAuthenticated ? (
              <button className="btn-outline" onClick={() => navigate('/')}>
                Logout
              </button>
            ) : (
              <Link to="/" className="btn-primary">
                Donate Now
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-text-muted hover:text-primary focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-border-light">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="block px-3 py-2 rounded-md text-base font-medium text-text-muted hover:text-primary hover:bg-primary-bg"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-2 px-3">
               <Link to="/" className="w-full text-center block btn-primary" onClick={() => setIsOpen(false)}>
                 Donate Now
               </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
