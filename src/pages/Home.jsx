import Hero from '../components/sections/Hero';
import Stats from '../components/sections/Stats';
import About from '../components/sections/About';
import Skills from '../components/sections/Skills';
import Workflow from '../components/sections/Workflow';
import Testimonials from '../components/sections/Testimonials';
import Gallery from '../components/sections/Gallery';
import Contact from '../components/sections/Contact';

const Home = () => {
  return (
    <div className="flex flex-col bg-primary min-h-screen">
      <Hero />
      <Stats />
      
      <div className="relative overflow-hidden">
        {/* Section Video Background */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="https://drive.google.com/uc?export=download&id=1hLtousOQ8rjYK-LqdyCm3u1Pb6t0mAc7" type="video/mp4" />
          </video>
          {/* Overlay to ensure readability */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"></div>
        </div>

        <div className="relative z-10 space-y-4 pt-10">
          <About />
          <Skills />
          <Workflow />
          <Testimonials />
          <Gallery />
          <Contact />
        </div>
      </div>
    </div>
  );
};

export default Home;
