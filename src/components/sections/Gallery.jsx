import { motion } from 'framer-motion';

// Using actual images from the stock folder
const galleryImages = [
  '/c1.jpeg',
  '/c2.jpeg',
  '/c3.jpeg',
  '/c4.jpeg',
  '/c5.jpeg',
  '/c6.jpeg',
  '/c7.jpeg',
  '/c8.jpeg'
];

const Gallery = () => {
  return (
    <section id="gallery" className="py-24 px-4 max-w-7xl mx-auto z-10 relative">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4 text-glow">Creative Gallery</h2>
        <p className="text-gray-400">Glimpses into recent projects and designs.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {galleryImages.map((src, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group relative overflow-hidden rounded-2xl glass aspect-square border border-white/10"
          >
            <div className="absolute inset-0 bg-accent1/20 opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none mix-blend-overlay" />
            <img 
              src={src} 
              alt={`Gallery Image ${index + 1}`} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=800&q=80'; }} 
            />
            {/* Hover Glow Border */}
            <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-accent1/50 group-hover:shadow-[inset_0_0_20px_rgba(212,175,55,0.3)] transition-all z-20 pointer-events-none" />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
