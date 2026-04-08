import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { GraduationCap, Award } from 'lucide-react';
import profileImg from '../../assets/person.jpeg';


const LinkedinIcon = ({ size = 24, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

const About = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section id="about" className="py-32 px-4 max-w-7xl mx-auto relative z-10 overflow-hidden">


      {/* Dim Background Text */}
      <div className="absolute top-10 md:top-16 left-1/2 -translate-x-1/2 pointer-events-none opacity-[0.03] select-none z-[-1] blur-md w-full text-center">
        <span className="text-[6rem] sm:text-[10rem] md:text-[14rem] font-black tracking-widest text-white whitespace-nowrap uppercase">ABOUT</span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16 relative z-10 mt-10 md:mt-20"
      >
        <h2 className="text-4xl md:text-5xl font-black mb-4 text-glow tracking-wide text-white">About Me</h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-start relative z-10">

        {/* LEFT: Profile Image */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2 flex justify-center lg:sticky lg:top-32"
        >
          {/* Parallax interaction container */}
          <div
            className="relative w-[280px] h-[280px] md:w-[360px] md:h-[360px]"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ perspective: 1000 }}
          >
            {/* Floating animation container */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="w-full h-full"
            >
              <motion.div
                style={{ rotateX, rotateY }}
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="w-full h-full relative group"
              >
                {/* Glowing background blob */}
                <div className="absolute inset-0 bg-gradient-to-tr from-accent1 to-accent2 rounded-full blur-[40px] opacity-40 group-hover:opacity-60 transition-opacity duration-700"></div>

                {/* Image Frame with soft glow border */}
                <div className="relative w-full h-full rounded-full p-2 bg-white/5 border border-white/20 backdrop-blur-md group-hover:border-accent1/60 transition-colors duration-500 shadow-[0_0_40px_rgba(255,255,255,0.1)] group-hover:shadow-[0_0_50px_rgba(212,175,55,0.3)]">
                  <img
                    src={profileImg}
                    alt="Abhinav Patta Profile"
                    className="w-full h-full rounded-full object-cover pointer-events-none"
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        {/* RIGHT: Content Structure */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="lg:col-span-3 space-y-8"
        >
          {/* About Text Block */}
          <div className="glass p-8 md:p-10 rounded-3xl border border-white/10 bg-black/40 backdrop-blur-xl hover:shadow-[0_0_20px_rgba(255,255,255,0.03)] transition-all duration-500">
            <div className="space-y-6 text-gray-300 text-lg leading-relaxed font-medium">
              <p>
                I am Abhinav Patta, a passionate and driven individual focused on building impactful digital experiences through modern technology and creative design.
              </p>
              <p>
                Currently, I am pursuing my studies in technology with a strong interest in innovation, problem-solving, and real-world application development. I continuously explore new tools and techniques to enhance my skills and stay ahead in the evolving tech landscape.
              </p>
              <p>
                I possess strong leadership qualities and have experience in guiding projects, collaborating with teams, and turning ideas into structured outcomes. I believe in taking initiative, maintaining clarity in execution, and delivering results that create value.
              </p>
              <p>
                My work reflects a blend of technical precision and creative thinking, especially in areas like 3D web design, portfolio development, and user-focused solutions.
              </p>
              <p>
                I am always open to opportunities, collaborations, and innovative projects that challenge me to grow further.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
