import { motion } from 'framer-motion';
import { Star, ShieldCheck, CheckCircle, ArrowRight } from 'lucide-react';

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Student",
    text: "My portfolio finally stands out. I started getting interview calls within a week!",
    image: "/c5.jpeg",
    rating: 5
  },
  {
    name: "Sneha Reddy",
    role: "Startup Founder",
    text: "The 3D design and UI are next level. It looks like a premium product website.",
    image: "/c6.jpeg",
    rating: 5
  },
  {
    name: "Arjun Verma",
    role: "Freelancer",
    text: "Fast delivery, clean design, and very professional work. Highly recommended.",
    image: "/c7.jpeg",
    rating: 5
  },
  {
    name: "Priya Nair",
    role: "Business Owner",
    text: "My website conversion improved after redesign. Great attention to detail.",
    image: "/c8.jpeg",
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-32 px-4 max-w-7xl mx-auto relative z-10 overflow-hidden">
      {/* HEADER SECTION */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16 relative"
      >
        <h2 className="text-4xl md:text-5xl font-black mb-4 text-glow tracking-wide relative z-10 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
          Trusted by Clients & Creators
        </h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto relative z-10">
          Real feedback from people I've worked with.
        </p>

        {/* TRUST ELEMENTS */}
        <div className="flex flex-wrap justify-center gap-6 mt-8 relative z-10">
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
            <CheckCircle className="text-accent1 w-4 h-4" />
            <span className="text-sm font-medium text-gray-300">10+ Projects Completed</span>
          </div>
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
            <ShieldCheck className="text-green-400 w-4 h-4" />
            <span className="text-sm font-medium text-gray-300">100% Client Satisfaction</span>
          </div>
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
            <Star className="text-accent1 w-4 h-4 fill-accent1" />
            <span className="text-sm font-medium text-gray-300">Fast Delivery Guaranteed</span>
          </div>
        </div>
      </motion.div>

      {/* HORIZONTAL SCROLL / GRID FOR TESTIMONIALS */}
      {/* On mobile it collapses to a regular grid (vertical scroll), on larger screens it can be a grid or horizontal. I'll use a responsive grid. */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
        {testimonials.map((testi, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15, duration: 0.5 }}
            className="group relative glass p-6 rounded-3xl flex flex-col transition-all duration-500 hover:scale-[1.03] hover:shadow-[0_0_25px_rgba(255,255,255,0.08)] border border-white/10 hover:border-white/20 bg-black/40 backdrop-blur-xl"
          >
            {/* Subtle inner glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            {/* Content */}
            <div className="flex items-start gap-4 mb-4 relative z-10">
              <img 
                src={testi.image} 
                alt={testi.name} 
                className="w-12 h-12 rounded-full object-cover border border-white/10 group-hover:border-accent1/50 transition-colors duration-300" 
              />
              <div>
                <h4 className="font-bold text-white flex items-center gap-1.5">
                  {testi.name}
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                </h4>
                <p className="text-xs text-gray-400 font-medium">{testi.role}</p>
              </div>
            </div>
            
            <div className="flex gap-1 mb-4 relative z-10">
              {[...Array(testi.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-accent1 fill-accent1 filter drop-shadow-[0_0_2px_rgba(212,175,55,0.8)]" />
              ))}
            </div>

            <p className="text-sm text-gray-300 leading-relaxed relative z-10 flex-grow italic">
              "{testi.text}"
            </p>
          </motion.div>
        ))}
      </div>

      {/* CTA BELOW TESTIMONIALS */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="mt-20 text-center relative z-10"
      >
        <p className="text-xl text-gray-300 mb-6 font-medium">Ready to build something amazing?</p>
        <a 
          href="#contact" 
          className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full font-bold transition-all duration-300 hover:bg-gray-200 hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] group overflow-hidden relative"
        >
          <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out"></span>
          <span className="relative z-10">Start Your Project</span>
          <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
        </a>
      </motion.div>
    </section>
  );
};

export default Testimonials;
