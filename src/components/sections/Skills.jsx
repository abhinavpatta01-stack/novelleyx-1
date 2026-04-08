import { motion } from 'framer-motion';
import { Code2 } from 'lucide-react';


const Skills = () => {
  const skillsList = [
    { name: 'AI Prompt Engineer', level: 95 },
    { name: 'PPT Master', level: 90 },
    { name: 'Logical Thinking', level: 96 },
    { name: 'Problem Solving', level: 94 },
    { name: 'Web Development with Advance AI', level: 92 },
    { name: 'UI/UX & Creative Design', level: 88 },
    { name: '3D Rendering', level: 85 },
    { name: 'Automation', level: 86 },
    { name: 'SEO', level: 82 }
  ];

  return (
    <section id="skills" className="py-20 px-4 max-w-7xl mx-auto relative z-10 overflow-hidden">

      
      {/* Dim Background Text */}
      <div className="absolute top-10 md:top-16 left-1/2 -translate-x-1/2 pointer-events-none opacity-[0.03] select-none z-[-1] blur-md w-full text-center">
        <span className="text-[6rem] sm:text-[10rem] md:text-[14rem] font-black tracking-widest text-white whitespace-nowrap uppercase">SKILLS</span>
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-black mb-4 text-glow tracking-wide text-white">Skills Expertise</h2>
      </motion.div>

      <div className="glass p-8 md:p-10 rounded-3xl border border-white/10 bg-black/30 hover:bg-white/5 hover:border-white/20 transition-all duration-300 max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400 shadow-inner">
            <Code2 size={24} />
          </div>
          <h3 className="text-2xl font-bold text-white">My Expertise</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
          {skillsList.map((skill, i) => (
            <div key={i} className="space-y-2">
              <div className="flex justify-between text-sm font-medium">
                <span className="text-white">{skill.name}</span>
                <span className="text-gray-400">{skill.level}%</span>
              </div>
              <div className="w-full bg-white/5 border border-white/10 rounded-full h-2.5 overflow-hidden shadow-inner">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: 0.1 * i, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-accent1 to-white/40 rounded-full relative"
                >
                  <div className="absolute inset-0 bg-white/10 blur-[1px]"></div>
                </motion.div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
