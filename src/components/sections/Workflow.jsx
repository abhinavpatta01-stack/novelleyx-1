import { motion } from 'framer-motion';
import { Lightbulb, Pen, Code, Rocket } from 'lucide-react';

const steps = [
  {
    icon: <Lightbulb className="w-8 h-8 text-accent1" />,
    title: 'Understanding',
    description: 'We dive deep into your idea, target audience, and core business goals.'
  },
  {
    icon: <Pen className="w-8 h-8 text-white" />,
    title: 'Designing',
    description: 'Crafting visually stunning, high-converting UI/UX and 3D experiences.'
  },
  {
    icon: <Code className="w-8 h-8 text-accent1" />,
    title: 'Building',
    description: 'Engineering fast, responsive, and robust modern web architectures.'
  },
  {
    icon: <Rocket className="w-8 h-8 text-accent1" />,
    title: 'Delivery',
    description: 'Testing, optimizing, and launching your project to the world.'
  }
];

const Workflow = () => {
  return (
    <section id="workflow" className="py-24 px-4 max-w-7xl mx-auto relative z-10">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4 text-glow">How I Work</h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          A streamlined 4-step process to transform your vision into reality.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="flex flex-col items-center text-center relative"
          >
            <div className="w-20 h-20 rounded-full glass flex items-center justify-center mb-6 relative z-10">
              {step.icon}
            </div>
            
            {/* Connector Line (Hidden on mobile, visible on desktop) */}
            {index < steps.length - 1 && (
              <div className="hidden lg:block absolute top-10 left-[60%] w-full h-[1px] bg-gradient-to-r from-white/20 to-transparent z-0" />
            )}

            <h3 className="text-xl font-bold mb-3">{step.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Workflow;
