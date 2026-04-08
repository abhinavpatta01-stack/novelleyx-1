import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Lock, ArrowRight, LoaderCircle } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }

    if (!email.toLowerCase().endsWith('@gmail.com')) {
      setError('Only @gmail.com email addresses are accepted.');
      return;
    }

    setIsSubmitting(true);

    // Mock API call to simulate login without needing a backend server
    setTimeout(() => {
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('userEmail', email);
      setIsSubmitting(false);
      navigate('/');
    }, 1500);
  };

  return (
    <section className="min-h-screen pt-24 pb-12 flex items-center justify-center px-4 relative overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass p-10 md:p-14 rounded-3xl w-full max-w-md relative z-10"
      >
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-white mb-2 text-glow">Sign In</h1>
          <p className="text-gray-400 text-sm">Access exclusive services & pricing</p>
        </div>

        <form className="flex flex-col gap-6" onSubmit={handleLogin}>
          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-xl text-sm text-center"
            >
              {error}
            </motion.div>
          )}

          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-accent1 transition-colors">
              <User size={18} />
            </div>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-black/40 border border-white/10 rounded-xl pl-11 pr-4 py-4 text-white focus:outline-none focus:border-accent1/50 focus:shadow-[0_0_15px_rgba(212,175,55,0.2)] transition-all" 
              placeholder="Email address" 
            />
          </div>

          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-accent2 transition-colors">
              <Lock size={18} />
            </div>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black/40 border border-white/10 rounded-xl pl-11 pr-4 py-4 text-white focus:outline-none focus:border-accent1/50 focus:shadow-[0_0_15px_rgba(212,175,55,0.2)] transition-all" 
              placeholder="Password" 
            />
          </div>

          <div className="flex items-center justify-between mt-2">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input type="checkbox" className="w-4 h-4 rounded border-white/10 bg-black/40 accent-accent1" />
              <span className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">Remember me</span>
            </label>
            <a href="#" className="text-sm text-accent1 hover:text-white transition-colors">Forgot Password?</a>
          </div>

          <button 
            type="submit" 
            disabled={isSubmitting}
            className="w-full bg-white text-black font-bold py-4 rounded-xl mt-4 flex items-center justify-center gap-2 hover:bg-accent1 hover:text-white transition-all hover:shadow-glow-accent group disabled:opacity-70 disabled:hover:bg-white disabled:hover:text-black disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <LoaderCircle size={18} className="animate-spin" /> Authenticating...
              </>
            ) : (
              <>
                Sign In <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-white/10 text-center">
          <p className="text-sm text-gray-400">
            Don't have an account? <a href="/#contact" className="text-white hover:text-accent1 transition-colors font-medium">Contact me</a>
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default Login;
