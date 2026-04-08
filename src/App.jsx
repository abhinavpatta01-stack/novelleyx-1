import { useState, useEffect } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Pricing from './pages/Pricing';
import Login from './pages/Login';
import ServicesPage from './pages/ServicesPage';
import ProjectsPage from './pages/ProjectsPage';
import EtherealBackground from './components/EtherealBackground';

function App() {
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    // 4 second loading time before smooth transparent transition
    const timer = setTimeout(() => {
      setLoading(false);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (loading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [loading]);

  // Routes that should use the immersive video background
  const videoRoutes = ['/login'];
  
  // Routes that should not show a global background
  const excludedFromStars = ['/', '/login', '/pricing', '/services', '/projects'];
  const showStarBackground = !excludedFromStars.includes(location.pathname);
  const showVideoBackground = videoRoutes.includes(location.pathname);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            className="fixed inset-0 z-[9999] bg-black flex items-center justify-center overflow-hidden"
          >
            <video
              autoPlay
              muted
              playsInline
              loop
              className="absolute inset-0 w-full h-full object-cover"
            >
              <source src="/loader-video.mp4" type="video/mp4" />
            </video>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="min-h-screen flex flex-col font-sans relative">
        {/* Global Ethereal Star Background (Conditional) */}
        {showStarBackground && (
          <div className="fixed inset-0 z-[0]">
            <EtherealBackground />
          </div>
        )}

        {/* Global Immersive Video Background (Conditional) */}
        <AnimatePresence mode="wait">
          {showVideoBackground && (
            <motion.div 
              key="global-video-bg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1, ease: "easeInOut" }}
              className="fixed inset-0 z-[0] bg-black"
            >
              <video 
                autoPlay 
                muted 
                loop 
                playsInline 
                preload="auto"
                className="w-full h-full object-cover opacity-80"
              >
                <source src="https://drive.google.com/uc?export=download&id=17cp1OFwzWQzYVrIaduKWh0AE_rbnRJRe" type="video/mp4" />
                {/* Fallback to local video if drive link fails */}
                <source src="/bg-video.mp4" type="video/mp4" />
              </video>
              {/* Overlay for better readability across all pages */}
              <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]"></div>
            </motion.div>
          )}
        </AnimatePresence>
        
        <Navbar />
        <main className="flex-grow relative z-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
