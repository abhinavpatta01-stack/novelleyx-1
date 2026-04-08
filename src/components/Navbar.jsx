import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';

  const menuItems = [
    { label: 'Home', href: '/#' },
    { label: 'About', href: '/#about' },
    { label: 'Skills', href: '/#skills' },
    { label: 'Workflow', href: '/#workflow' },
    { label: 'Reviews', href: '/#testimonials' },
    { label: 'Gallery', href: '/#gallery' },
    { label: 'Contact', href: '/#contact' },
  ];

  return (
    <>
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl z-50">
        <div className="bg-black/20 backdrop-blur-md border border-white/5 rounded-full px-6 py-3 flex items-center justify-between overflow-hidden shadow-2xl">
          <Link to="/" className="flex items-center gap-2 group shrink-0">
            <img src="/logo-and-name.jpeg" alt="NOVELLEYX Logo" className="h-8 w-8 rounded-full object-cover border border-white/10" />
            <span className="font-bold tracking-wider text-accent1 text-glow hidden sm:block">NOVELLEYX</span>
          </Link>

          {isHome ? (
            <div className="hidden md:flex items-center gap-8 px-4">
              {menuItems.map((item, idx) => (
                <a 
                  key={idx} 
                  href={item.href} 
                  className="text-sm font-medium text-gray-400 hover:text-white transition-all duration-300 relative group py-1"
                >
                  {item.label}
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-accent1 transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-6 px-4">
              <Link to="/" className="text-sm font-medium text-gray-400 hover:text-white transition-colors flex items-center gap-1">
                <ChevronRight size={14} className="rotate-180" /> Back to Home
              </Link>
            </div>
          )}

          <div className="flex items-center gap-4 shrink-0">
            {localStorage.getItem('isAuthenticated') === 'true' ? (
              <button 
                onClick={() => {
                  localStorage.removeItem('isAuthenticated');
                  localStorage.removeItem('userEmail');
                  navigate('/');
                }}
                className="hidden sm:block px-6 py-2 rounded-full bg-accent1 text-black font-bold text-sm tracking-wide hover:shadow-[0_0_15px_rgba(212,175,55,0.4)] transition-all"
              >
                Sign Out
              </button>
            ) : (
              <Link to="/login" className="hidden sm:block px-6 py-2 rounded-full bg-white text-black font-bold text-sm tracking-wide hover:shadow-[0_0_15px_rgba(255,255,255,0.4)] transition-all">
                Login
              </Link>
            )}
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-full hover:bg-white/10 transition-colors border border-transparent hover:border-white/20 text-white"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Hamburger Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed top-24 right-[5%] z-40 glass rounded-2xl p-6 min-w-[250px]"
          >
            <div className="flex flex-col gap-4">
              <Link 
                to="/services" 
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-white/10 transition-colors group"
              >
                <span className="font-medium">Services</span>
                <ChevronRight size={16} className="group-hover:text-accent1" />
              </Link>
              <Link 
                to="/pricing" 
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-white/10 transition-colors group"
              >
                <span className="font-medium">Pricing</span>
                <ChevronRight size={16} className="group-hover:text-accent1" />
              </Link>
              <Link 
                to="/projects" 
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between p-3 rounded-lg hover:bg-white/10 transition-colors group"
              >
                <span className="font-medium">Featured Work</span>
                <ChevronRight size={16} className="group-hover:text-accent1" />
              </Link>
              {localStorage.getItem('isAuthenticated') === 'true' ? (
                <button 
                  onClick={() => {
                    localStorage.removeItem('isAuthenticated');
                    localStorage.removeItem('userEmail');
                    setIsOpen(false);
                    navigate('/');
                  }}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-white/10 transition-colors group text-left w-full"
                >
                  <span className="font-medium text-red-400">Sign Out</span>
                  <ChevronRight size={16} className="group-hover:text-red-400" />
                </button>
              ) : (
                <Link 
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-white/10 transition-colors group"
                >
                  <span className="font-medium">Login</span>
                  <ChevronRight size={16} className="group-hover:text-accent2" />
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
