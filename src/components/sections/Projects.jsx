import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const GithubIcon = ({ size = 24, className = "" }) => (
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
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.12-.34 6.4-1.54 6.4-6.98 0-1.54-.5-2.8-1.4-3.8.14-.36.6-1.8-.14-3.8 0 0-1.15-.36-3.8 1.4-1.2-.34-2.5-.5-3.8-.5s-2.6.16-3.8.5C4.15 2.1 3 2.4 3 2.4c-.74 2 .02 3.44.16 3.8-.9.99-1.4 2.26-1.4 3.8 0 5.4 3.28 6.64 6.4 6.98-.3.26-.58.68-.68 1.34-.6.28-2.1.98-3.02-1.16 0 0-.58-1.04-1.64-1.12 0 0-1.1-.02-.08.7.08.06.8.36 1.2 1.62 0 0 .6 2.06 3.5 1.42V22" />
  </svg>
);

const projects = [
  {
    title: '3D Portfolio Website',
    tagline: 'Interactive 3D hero section with smooth animations.',
    tech: ['React', 'Three.js', 'Framer Motion', 'Tailwind CSS'],
    thumbnail: '/slide-1.jpeg',
    problem: 'Need a portfolio that stands out in the crowded developer market.',
    solution: 'Built a highly immersive 3D experience that captures attention instantly.',
    features: ['Interactive 3D Elements', 'GSAP / Framer Animations', 'Premium Dark UI']
  },
  {
    title: 'Custom Business Website',
    tagline: 'Built for client branding with conversion-focused design.',
    tech: ['Next.js', 'Tailwind', 'Vercel'],
    thumbnail: '/c1.jpeg',
    problem: 'Client had low conversion rates on their old legacy site.',
    solution: 'Redesigned from the ground up focusing on speed, aesthetics, and clear CTAs.',
    features: ['Fast and Responsive', 'SEO Optimized', 'Glassmorphism Aesthetics']
  },
  {
    title: 'AI-Based Website Concept',
    tagline: 'Smart UI interactions and automation features.',
    tech: ['React', 'OpenAI API', 'Node.js'],
    thumbnail: '/c2.jpeg',
    problem: 'Exploring how AI can generate dynamic UI states tailored to users.',
    solution: 'Implemented generative UI elements that adapt to user behavior.',
    features: ['Smart Chatbots', 'Dynamic Layouts', 'Automated Content']
  },
  {
    title: 'Accident Alert System',
    tagline: 'Safety-focused innovation combining hardware & software.',
    tech: ['IoT / Arduino', 'React Dashboard', 'Twilio API'],
    thumbnail: '/c3.jpeg',
    problem: 'Delayed emergency response times during rural highway accidents.',
    solution: 'Engineered a crash-detection sensor network that alerts responders instantly.',
    features: ['Real-time Alerts', 'GPS Tracking', 'Mobile Dashboard']
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-4 max-w-7xl mx-auto relative z-10">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4 text-glow">Featured Work</h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          I don't just build websites; I engineer interactive experiences that elevate brands and captivate users.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group relative rounded-3xl glass overflow-hidden flex flex-col h-full"
          >
            {/* Thumbnail */}
            <div className="relative h-64 overflow-hidden border-b border-white/10">
              <img 
                src={project.thumbnail} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80'; }} 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-6 right-6">
                <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-accent1 transition-colors">{project.title}</h3>
                <p className="text-gray-300 text-sm font-medium">{project.tagline}</p>
              </div>
            </div>

            {/* Content Details (Visible initially, but clean) */}
            <div className="p-6 md:p-8 flex-grow flex flex-col relative z-20 bg-black/20">
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((t, i) => (
                  <span key={i} className="text-xs font-semibold px-3 py-1 rounded-full bg-white/10 text-accent2 border border-white/5">
                    {t}
                  </span>
                ))}
              </div>

              <div className="space-y-4 mb-6 flex-grow">
                <div>
                  <h4 className="text-accent1 text-sm font-bold uppercase tracking-wider mb-1">Problem</h4>
                  <p className="text-gray-400 text-sm">{project.problem}</p>
                </div>
                <div>
                  <h4 className="text-green-400 text-sm font-bold uppercase tracking-wider mb-1">Solution</h4>
                  <p className="text-gray-300 text-sm">{project.solution}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex justify-between items-center mt-auto">
                <ul className="text-xs text-gray-400 space-y-1">
                  {project.features.slice(0, 2).map((feat, i) => (
                    <li key={i} className="flex items-center gap-1.5 ">
                      <span className="w-1 h-1 rounded-full bg-white"></span> {feat}
                    </li>
                  ))}
                </ul>
                <div className="flex gap-3">
                  <Link to="/" className="p-2 glass glass-hover rounded-full text-white" title="View Github">
                    <GithubIcon size={18} />
                  </Link>
                  <button className="p-2 glass glass-hover rounded-full text-white" title="Live Demo">
                    <ExternalLink size={18} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
