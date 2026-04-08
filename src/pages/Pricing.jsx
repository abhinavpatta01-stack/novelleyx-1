import { useState } from 'react';
import { motion } from 'framer-motion';
import { MonitorPlay, Smartphone, MessageCircle, BarChart, CheckCircle, XCircle, ArrowRight } from 'lucide-react';

const pricingServices = [
  {
    title: 'Custom Web Development',
    subtitle: 'High-performance, scalable web applications tailored to your needs.',
    icon: <MonitorPlay className="w-8 h-8 text-accent1" />,
    tiers: [
      { name: 'Starter', price: '₹999', popular: false },
      { name: 'Pro', price: '₹2,499', popular: true },
      { name: 'Premium', price: '₹4,999+', popular: false },
    ],
    features: [
      'React / Next.js development',
      'Premium UI/UX design',
      'Fully responsive',
      'Smooth animations',
      'SEO-ready structure',
      'Fast performance'
    ]
  },
  {
    title: 'Mobile Applications',
    subtitle: 'Cross-platform mobile apps with smooth performance and modern UI.',
    icon: <Smartphone className="w-8 h-8 text-accent1" />,
    tiers: [
      { name: 'Starter', price: '₹29,999', popular: false },
      { name: 'Pro', price: '₹59,999', popular: true },
      { name: 'Premium', price: '₹1,00,000+', popular: false },
    ],
    features: [
      'React Native apps',
      'Smooth animations',
      'API integrations',
      'App store deployment',
      'Performance optimization'
    ]
  },
  {
    title: 'WhatsApp Automation',
    subtitle: 'Automate customer interactions and boost engagement with smart systems.',
    icon: <MessageCircle className="w-8 h-8 text-green-400" />,
    tiers: [
      { name: 'Starter', price: '₹7,999', popular: false },
      { name: 'Pro', price: '₹18,999', popular: true },
      { name: 'Premium', price: '₹29,999+', popular: false },
    ],
    features: [
      'Custom chatbots',
      'Automated replies',
      'API integrations',
      'Lead generation system',
      '24/7 automation'
    ]
  },
  {
    title: 'SEO & Digital Marketing',
    subtitle: 'Data-driven strategies to grow your online presence and conversions.',
    icon: <BarChart className="w-8 h-8 text-blue-400" />,
    tiers: [
      { name: 'Starter', price: '₹4,999/mo', popular: false },
      { name: 'Pro', price: '₹9,999/mo', popular: true },
      { name: 'Premium', price: '₹19,999/mo', popular: false },
    ],
    features: [
      'Technical SEO',
      'Keyword strategy',
      'Content optimization',
      'Analytics tracking',
      'Performance growth'
    ]
  }
];

const Pricing = () => {
  const [selectedTiers, setSelectedTiers] = useState(
    pricingServices.map(service => service.tiers.findIndex(t => t.popular))
  );

  const handleTierSelect = (serviceIndex, tierIndex) => {
    const newSelected = [...selectedTiers];
    newSelected[serviceIndex] = tierIndex;
    setSelectedTiers(newSelected);
  };

  return (
    <section className="pt-32 pb-24 px-4 min-h-screen relative overflow-hidden flex flex-col items-center">
      <div className="max-w-7xl mx-auto w-full relative z-10">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16 mt-8 relative z-10"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-[0.03] select-none z-[-1]">
          <span className="text-[6rem] sm:text-[10rem] md:text-[14rem] font-black tracking-widest text-white whitespace-nowrap">PRICING</span>
        </div>
        <h2 className="text-4xl md:text-5xl font-black mb-4 text-glow tracking-wide text-white">
          Pricing
        </h2>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Premium investments for unparalleled digital experiences.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
        {pricingServices.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15, duration: 0.5 }}
            className="group relative glass p-8 md:p-10 rounded-3xl flex flex-col transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(255,255,255,0.08)] overflow-hidden border border-white/10 hover:border-white/20 bg-black/40 backdrop-blur-xl"
          >
            {/* Subtle inner hover glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            {/* Header: Icon, Title, Subtitle */}
            <div className="mb-6 p-4 bg-white/5 rounded-2xl self-start backdrop-blur-md border border-white/10 shadow-[0_0_15px_rgba(255,255,255,0.02)]">
              {service.icon}
            </div>
            
            <h3 className="text-3xl font-bold mb-3 text-white">{service.title}</h3>
            <p className="text-gray-400 mb-8 leading-relaxed">{service.subtitle}</p>
            
            {/* Pricing Tiers Stack */}
            <div className="flex flex-col gap-3 mb-8 bg-black/20 p-5 rounded-2xl border border-white/5 shadow-inner">
              {service.tiers.map((tier, tIdx) => {
                const isSelected = selectedTiers[index] === tIdx;
                return (
                  <button 
                    key={tIdx} 
                    onClick={() => handleTierSelect(index, tIdx)}
                    className={`flex items-center w-full justify-between p-4 rounded-xl transition-all duration-300 cursor-pointer ${isSelected ? 'bg-white/10 border border-white/20 shadow-[0_0_15px_rgba(255,255,255,0.05)] scale-[1.02]' : 'border border-white/5 border-transparent hover:border-white/10 hover:bg-white/5'}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`font-bold ${isSelected ? 'text-accent1 text-lg' : 'text-gray-300'}`}>{tier.name}</span>
                      {tier.popular && (
                        <span className="text-[10px] uppercase font-black tracking-wider bg-accent1 text-black px-2.5 py-1 rounded-full shadow-[0_0_10px_rgba(212,175,55,0.4)]">
                          Popular
                        </span>
                      )}
                    </div>
                    <span className={`font-black ${isSelected ? 'text-white text-xl' : 'text-gray-200'}`}>{tier.price}</span>
                  </button>
                );
              })}
            </div>

            {/* Requirements / Features */}
            <ul className="space-y-4 mb-10 flex-grow">
              {service.features.map((feature, idx) => {
                const selectedTierIndex = selectedTiers[index];
                let isIncluded = false;
                
                // Starter: index 0 -> first 2 features
                // Pro: index 1 -> first 4 features
                // Premium: index 2 -> all features
                if (selectedTierIndex === 0) isIncluded = idx < 2;
                else if (selectedTierIndex === 1) isIncluded = idx < 4;
                else if (selectedTierIndex === 2) isIncluded = true;
                
                return (
                  <li key={idx} className={`flex items-center gap-3 text-sm font-medium transition-all duration-300 ${isIncluded ? 'text-gray-200' : 'text-gray-500 opacity-50'}`}>
                    {isIncluded ? (
                      <CheckCircle className="w-5 h-5 text-accent1/80 shrink-0" />
                    ) : (
                      <XCircle className="w-5 h-5 text-gray-600 shrink-0" />
                    )}
                    <span className={isIncluded ? '' : 'line-through decoration-gray-700'}>{feature}</span>
                  </li>
                );
              })}
            </ul>

            {/* CTA Button */}
            <a 
              href={`https://wa.me/917075853225?text=${encodeURIComponent(`Hello, I'm interested in the ${service.title} service (${service.tiers[selectedTiers[index]].name} plan at ${service.tiers[selectedTiers[index]].price}). Could we discuss the project?`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full relative overflow-hidden group bg-white text-black font-black py-4 rounded-full flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] mt-auto"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out"></span>
              <span className="relative z-10">Start Project</span>
              <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        ))}
      </div>

      {/* Disclaimed Text */}
      <div className="text-center mt-12 relative z-10">
        <p className="text-sm text-gray-500 font-medium italic opacity-80 hover:opacity-100 transition-opacity">
          Final pricing may vary based on project complexity and requirements.
        </p>
      </div>
      </div>
    </section>
  );
};

export default Pricing;
