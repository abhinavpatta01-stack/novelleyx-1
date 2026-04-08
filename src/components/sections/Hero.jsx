import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden px-4">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-60 pointer-events-none"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260217_030345_246c0224-10a4-422c-b324-070b7c0eceda.mp4"
      ></video>

      {/* Decorative dark overlay to preserve text readability */}
      <div className="absolute inset-0 bg-black/50 z-0 pointer-events-none"></div>

      {/* Background glow blobs */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-accent1/20 rounded-full blur-[100px] pointer-events-none z-0" />

      <div className="text-center z-10 max-w-5xl mt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-4 text-white text-glow">
            Hi, I’m <span className="text-accent1">Abhinav Patta</span>
          </h1>
          <h2 className="text-2xl md:text-3xl font-medium text-gray-300 mb-6">
            Creative Developer & 3D Web Experience Designer
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
            I design and build immersive, high-performance web experiences that combine UI/UX, 3D interaction, and modern frontend engineering.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-6 justify-center"
        >
          <Link to="/services" className="px-8 py-4 rounded-full bg-white text-black font-bold hover:bg-accent1 hover:text-white transition-all hover:shadow-glow-accent cursor-pointer z-20 relative">
            View Services
          </Link>
          <a href="#contact" className="px-8 py-4 rounded-full glass glass-hover text-white font-medium border border-white/20 cursor-pointer z-20 relative">
            Contact Me
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
