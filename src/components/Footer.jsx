import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="mt-12 py-4 border-t border-white/10 glass text-center">
      <p className="text-sm text-gray-400 flex items-center justify-center gap-2">
        Crafted with <Heart size={14} className="text-accent2" /> by NOVELLEYX © {new Date().getFullYear()}
      </p>
    </footer>
  );
};

export default Footer;
