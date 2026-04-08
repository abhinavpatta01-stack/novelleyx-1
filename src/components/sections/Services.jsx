import { motion } from 'framer-motion';
import { MonitorPlay, Smartphone, MessageCircle, BarChart, ArrowRight } from 'lucide-react';

const services = [
  {
    title: 'Custom Web Development',
    price: 'Starting from ₹12,999',
    subtitle: 'High-performance, scalable web applications tailored to your business needs.',
    features: ['React & Next.js', 'Premium UI Design', 'SEO Optimized', 'Responsive Design', 'Fast Performance'],
    icon: <MonitorPlay className="w-8 h-8 text-accent1" />,
    popular: true
  },
  {
    title: 'Mobile Applications',
    price: 'Starting from ₹29,999',
    subtitle: 'Cross-platform mobile apps with native-like performance and modern UI.',
    features: ['React Native Apps', 'Smooth Animations', 'App Store Setup', 'Performance Optimized'],
    icon: <Smartphone className="w-8 h-8 text-accent2" />,
    popular: false
  },
  {
    title: 'WhatsApp Automation',
    price: 'Starting from ₹9,999',
    subtitle: 'AI-driven automation to scale customer communication and sales.',
    features: ['Custom Chatbots', 'API Integrations', '24/7 Automation', 'Lead Handling System'],
    icon: <MessageCircle className="w-8 h-8 text-green-400" />,
    popular: false
  },
  {
    title: 'SEO & Digital Marketing',
    price: 'Starting from ₹4,999/month',
    subtitle: 'Data-driven strategies to grow your online presence and conversions.',
    features: ['Technical SEO', 'Content Strategy', 'Analytics Tracking', 'Performance Optimization'],
    icon: <BarChart className="w-8 h-8 text-blue-400" />,
    popular: false
  }
];

const Services = () => {
  return (
    <section id="services" className="py-24 px-4 max-w-7xl mx-auto relative z-10">
      <div className="text-center mb-16 mt-8 relative z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-[0.03] select-none z-[-1]">
          <span className="text-[6rem] sm:text-[10rem] md:text-[14rem] font-black tracking-widest text-white whitespace-nowrap">SERVICES</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-black mb-4 text-glow tracking-wide">Premium Services</h2>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          High-end digital solutions designed to elevate your brand.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className={`relative glass p-8 rounded-3xl flex flex-col transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] overflow-hidden ${service.popular ? 'border-accent1/30 shadow-glow-accent' : ''}`}
          >
            {/* Subtle Hover Glow Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            {service.popular && (
              <div className="absolute top-0 right-8 bg-accent1 text-black font-bold text-xs uppercase tracking-wider px-3 py-1 rounded-b-lg shadow-[0_0_15px_rgba(212,175,55,0.4)]">
                Most Popular
              </div>
            )}

            <div className="mb-6 p-4 bg-white/5 rounded-2xl self-start backdrop-blur-md border border-white/10">
              {service.icon}
            </div>
            
            <h3 className="text-2xl font-bold mb-2 text-white">{service.title}</h3>
            <p className="text-xl font-black text-white/90 mb-4">{service.price}</p>
            <p className="text-gray-400 mb-8 flex-grow leading-relaxed">{service.subtitle}</p>
            
            <ul className="space-y-3 mb-8">
              {service.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-3 text-sm text-gray-300 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent1 shadow-[0_0_5px_rgba(212,175,55,1)]"></span>
                  {feature}
                </li>
              ))}
            </ul>

            <a 
              href={`https://wa.me/917075853225?text=${encodeURIComponent(`Hello, I want to get a quote for ${service.title}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full relative overflow-hidden group bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 hover:border-white/30"
            >
              <span className="relative z-10">Get Quote</span>
              <ArrowRight className="relative z-10 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Services;
