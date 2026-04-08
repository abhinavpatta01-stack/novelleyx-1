import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const LinkedinIcon = ({ size = 24, className = "" }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
  >
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
);

const InstagramIcon = ({ size = 24, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("You should fill the details first");
      return;
    }
    alert("Request submitted successfully!");
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-32 px-4 max-w-7xl mx-auto relative z-10 overflow-hidden">
      {/* Dim Background Text */}
      <div className="absolute top-10 md:top-16 left-1/2 -translate-x-1/2 pointer-events-none opacity-[0.05] select-none z-[-1] blur-md w-full text-center">
        <span className="text-[6rem] sm:text-[10rem] md:text-[14rem] font-black tracking-widest text-white whitespace-nowrap">CONTACT</span>
      </div>

      <div className="text-center mb-16 relative z-10 mt-10 md:mt-20">
        <h2 className="text-4xl md:text-5xl font-black mb-4 text-glow tracking-wide text-white">Get in touch</h2>
        <p className="text-gray-400">Ready to transform your ideas into reality? Reach out directly or drop a message.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
        
        {/* Left: Info Cards */}
        <div className="space-y-6">

          <motion.a 
            href="mailto:abhinav.patta01@gmail.com"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-6 glass glass-hover p-6 rounded-2xl block"
          >
            <div className="p-4 bg-white/5 rounded-xl text-accent2">
              <Mail size={24} />
            </div>
            <div>
              <h4 className="text-sm text-gray-400">Email us</h4>
              <p className="text-white font-medium">abhinav.patta01@gmail.com</p>
            </div>
          </motion.a>

          <motion.a 
            href="tel:7075853225"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex items-center gap-6 glass glass-hover p-6 rounded-2xl block"
          >
            <div className="p-4 bg-white/5 rounded-xl text-accent1">
              <Phone size={24} />
            </div>
            <div>
              <h4 className="text-sm text-gray-400">Call/WhatsApp us</h4>
              <p className="text-white font-medium">7075853225</p>
            </div>
          </motion.a>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-6 glass glass-hover p-6 rounded-2xl block"
          >
            <div className="p-4 bg-white/5 rounded-xl text-green-400">
              <MapPin size={24} />
            </div>
            <div>
              <h4 className="text-sm text-gray-400">Our location</h4>
              <p className="text-white font-medium">Remote / Global</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col gap-4 mt-8"
          >
            <h4 className="text-sm text-gray-400 font-bold uppercase tracking-widest">Connect</h4>
            <div className="flex gap-4">
              <a 
                href="https://linkedin.com/in/abhinav-patta315067329" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-4 glass rounded-xl text-gray-300 hover:text-[#0A66C2] hover:bg-white/10 transition-all hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(10,102,194,0.3)]"
              >
                <LinkedinIcon size={24} />
              </a>
              <a 
                href="#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-4 glass rounded-xl text-gray-300 hover:text-[#E1306C] hover:bg-white/10 transition-all hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(225,48,108,0.3)]"
              >
                <InstagramIcon size={24} />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right: Form */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass p-8 md:p-10 rounded-3xl h-full flex flex-col"
        >
          <form className="flex flex-col gap-6 flex-grow" onSubmit={handleSubmit}>
            <div className="flex flex-col gap-2">
              <label className="text-sm text-gray-400 ml-2">Name</label>
              <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent1/50 focus:shadow-[0_0_10px_rgba(212,175,55,0.2)] transition-all" placeholder="Your Name" />
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-sm text-gray-400 ml-2">Email</label>
              <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent1/50 focus:shadow-[0_0_10px_rgba(212,175,55,0.2)] transition-all" placeholder="your@email.com" />
            </div>

            <div className="flex flex-col gap-2 flex-grow">
              <label className="text-sm text-gray-400 ml-2">Message</label>
              <textarea value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} className="w-full h-full min-h-[150px] bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent1/50 focus:shadow-[0_0_10px_rgba(212,175,55,0.2)] transition-all resize-none" placeholder="How can I help you?"></textarea>
            </div>

            <button type="submit" className="w-full bg-white text-black font-bold py-4 rounded-xl mt-4 flex items-center justify-center gap-2 hover:bg-accent1 hover:text-white transition-all hover:shadow-glow-accent group">
              Submit Request <Send size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        </motion.div>
        
      </div>
    </section>
  );
};

export default Contact;
