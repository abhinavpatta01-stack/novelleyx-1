import { motion } from 'framer-motion';
import { MonitorPlay, Smartphone, MessageCircle, BarChart } from 'lucide-react';

const services = [
  {
    title: 'Custom Web Development',
    description: 'High-performance, scalable web applications tailored to your business needs.',
    features: ['React & Next.js', 'Premium UI Design', 'SEO Optimized'],
    icon: <MonitorPlay className="w-8 h-8 text-accent1" />
  },
  {
    title: 'Mobile Applications',
    description: 'Cross-platform mobile apps with native-like performance and design.',
    features: ['React Native', 'Smooth Animations', 'App Store Setup'],
    icon: <Smartphone className="w-8 h-8 text-accent1" />
  },
  {
    title: 'WhatsApp Automation',
    description: 'AI-driven automation bots to scale your customer service and sales.',
    features: ['Custom Chatbots', 'API Integrations', '24/7 Support Setup'],
    icon: <MessageCircle className="w-8 h-8 text-green-400" />
  },
  {
    title: 'SEO & Digital Marketing',
    description: 'Data-driven strategies to boost your online presence and conversion rates.',
    features: ['Technical SEO', 'Content Strategy', 'Analytics Tracking'],
    icon: <BarChart className="w-8 h-8 text-blue-400" />
  }
];

const ServicesPage = () => {
  return (
    <section className="pt-32 pb-24 px-4 min-h-screen relative overflow-hidden flex flex-col justify-center">
      <div className="max-w-7xl mx-auto w-full relative z-10">
      <div className="text-center mb-16 relative">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white text-glow">Services</h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Comprehensive solutions for your digital growth.
        </p>

        {/* Background Typography */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-[0.03] overflow-hidden w-full text-center">
          <h1 className="text-[10rem] md:text-[12rem] font-black tracking-widest text-white select-none">SERVICES</h1>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass glass-hover p-8 rounded-2xl flex flex-col"
          >
            <div className="mb-6 p-4 bg-white/5 rounded-xl self-start">
              {service.icon}
            </div>
            <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
            <p className="text-gray-400 mb-6 flex-grow">{service.description}</p>
            <ul className="space-y-2">
              {service.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-2 text-sm text-gray-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent1"></span>
                  {feature}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
      </div>
    </section>
  );
};

export default ServicesPage;
