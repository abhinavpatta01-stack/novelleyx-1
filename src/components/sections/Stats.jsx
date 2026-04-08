import { motion } from 'framer-motion';

const stats = [
  { value: '5+', label: 'Projects Completed' },
  { value: '10+', label: 'Technologies Used' },
  { value: '100%', label: 'Client Satisfaction' },
];

const Stats = () => {
  return (
    <section className="py-12 border-y border-white/5 bg-black/40 relative z-10 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-around gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
          {stats.map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="px-4 py-4 md:py-0 w-full"
            >
              <h2 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-accent1 to-accent2 mb-2 text-glow">
                {stat.value}
              </h2>
              <p className="text-gray-400 font-medium tracking-wide uppercase text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
