import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { ThemeContext } from '../context/ThemeContext';
import ThemeToggle from '../components/common/ThemeToggle';
import mockupImg from '../assets/mockup.png';

const Landing = () => {
  const { user } = useContext(AuthContext);
  const { theme } = useContext(ThemeContext);
  const isDark = theme === 'dark';

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 dark:bg-[#030712] text-slate-900 dark:text-slate-100 selection:bg-brand-accent/30 transition-colors duration-500 font-sans">
      
      {/* Dynamic Ambient Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/20 dark:bg-emerald-600/20 rounded-full blur-[120px] mix-blend-multiply dark:mix-blend-screen animate-pulse" style={{ animationDuration: '8s' }}></div>
        <div className="absolute top-[20%] right-[-10%] w-[50%] h-[50%] bg-sky-400/20 dark:bg-sky-600/20 rounded-full blur-[120px] mix-blend-multiply dark:mix-blend-screen animate-pulse" style={{ animationDuration: '10s' }}></div>
        <div className="absolute bottom-[-20%] left-[20%] w-[60%] h-[40%] bg-purple-400/20 dark:bg-fuchsia-600/20 rounded-full blur-[120px] mix-blend-multiply dark:mix-blend-screen animate-pulse" style={{ animationDuration: '12s' }}></div>
        
        {/* Subtle Grid overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIyIiBjeT0iMiIgcj0iMSIgZmlsbD0icmdiYSgxMDAsIDExMCwgMTMwLCAwLjEpIi8+PC9zdmc+')] [mask-image:linear-gradient(to_bottom,white,transparent_80%)] z-0 opacity-100 dark:opacity-30"></div>
      </div>

      {/* Modern Navbar */}
      <nav className="relative z-50 container mx-auto px-6 py-6 border-b border-transparent">
        <div className="flex items-center justify-between glass-nav rounded-2xl px-6 py-4 border border-white/20 dark:border-white/5 backdrop-blur-xl bg-white/40 dark:bg-black/20 shadow-xl shadow-slate-200/20 dark:shadow-black/40">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-11 h-11 bg-gradient-to-tr from-brand-accent to-sky-400 rounded-xl flex items-center justify-center shadow-lg shadow-brand-accent/20 transition-all duration-500 group-hover:rotate-[360deg] group-hover:scale-110">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <span className="text-2xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-slate-700 to-slate-900 dark:from-white dark:via-slate-200 dark:to-white">BookLoop</span>
          </div>
          
          <div className="flex items-center gap-4 sm:gap-6">
            <ThemeToggle />
            {user ? (
              <Link to="/home" className="hidden sm:inline-flex px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-semibold transition-all shadow-md hover:shadow-xl hover:-translate-y-0.5">
                Dashboard
              </Link>
            ) : (
              <div className="hidden sm:flex items-center gap-4">
                <Link to="/login" className="px-4 py-2 font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors">
                  Login
                </Link>
                <Link to="/register" className="px-6 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold shadow-xl shadow-slate-900/20 dark:shadow-white/10 hover:shadow-2xl hover:scale-105 transition-all active:scale-95">
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 container mx-auto px-6 pt-24 pb-32 grid lg:grid-cols-2 gap-16 items-center">
        <div className="flex flex-col items-start text-left">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-accent/30 bg-brand-accent/5 dark:bg-brand-accent/10 backdrop-blur-md mb-8 animate-fade-in-up">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-brand-accent"></span>
            </span>
            <span className="text-sm font-semibold tracking-wide text-emerald-700 dark:text-emerald-400">Revolutionizing Book Trading</span>
          </div>
          
          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-tighter mb-8 leading-[1.05] animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <span className="block text-slate-800 dark:text-slate-100">Unlock your</span>
            <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-brand-accent via-emerald-400 to-sky-400">next chapter.</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-xl leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Trade, sell, or discuss your favorite stories on the most vibrant, premium network designed for modern bibliophiles globally.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            {user ? (
              <Link to="/home" className="group relative px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-2xl overflow-hidden shadow-2xl transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3">
                <div className="absolute inset-0 bg-gradient-to-r from-brand-accent/20 to-sky-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="relative z-10">Enter Dashboard</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            ) : (
              <>
                <Link to="/register" className="group relative px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-2xl overflow-hidden shadow-2xl transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3">
                  <div className="absolute inset-0 bg-gradient-to-r from-brand-accent/20 to-sky-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <span className="relative z-10">Get Started Free</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
                <Link to="/login" className="px-8 py-4 flex items-center justify-center gap-2 bg-white/50 dark:bg-white/5 backdrop-blur-md border border-slate-200 dark:border-white/10 hover:bg-white dark:hover:bg-white/10 rounded-2xl font-bold text-slate-800 dark:text-white transition-all hover:scale-[1.02] active:scale-[0.98]">
                  Log In
                </Link>
              </>
            )}
          </div>
          
          {/* Social Proof */}
          <div className="mt-12 flex items-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className={`w-10 h-10 rounded-full border-2 border-white dark:border-[#030712] bg-gradient-to-br ${i%2===0 ? 'from-emerald-300 to-emerald-500' : 'from-sky-300 to-sky-500'} flex items-center justify-center overflow-hidden shadow-sm`}>
                  <img src={`https://i.pravatar.cc/100?img=${10+i}`} alt="user" className="w-full h-full object-cover mix-blend-overlay opacity-80" />
                </div>
              ))}
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1 text-amber-400">
                {[1,2,3,4,5].map(i => <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}
              </div>
              <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Loved by 10,000+ readers</span>
            </div>
          </div>
        </div>

        {/* Hero Visual Mockup */}
        <div className="relative w-full h-full flex items-center justify-center lg:justify-end animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
           <div className="relative w-full max-w-xl aspect-[4/3] perspective-1000">
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-accent/30 to-sky-400/30 blur-3xl opacity-50 dark:opacity-40 animate-pulse" style={{ animationDuration: '4s' }}></div>                           
              <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl transition-transform duration-700 hover:rotate-[2deg] hover:scale-105 transform-style-3d border border-white/40 dark:border-white/10 group">
                <img src={mockupImg} alt="App Mockup" className="w-full h-full object-cover rounded-3xl group-hover:scale-110 transition-transform duration-1000" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                  <p className="text-white font-black text-xl translate-y-4 group-hover:translate-y-0 transition-transform duration-500">Immersive Book Browsing Experience</p>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -left-8 top-1/4 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md p-4 rounded-2xl shadow-xl dark:shadow-black/50 border border-slate-100/50 dark:border-slate-700/50 animate-float" style={{ animationDelay: '0s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-amber-100 dark:bg-amber-900/50 rounded-xl flex items-center justify-center">
                    <svg className="w-5 h-5 text-amber-600 dark:text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Real-time</p>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">Seamless Trades</p>
                  </div>
                </div>
              </div>

              <div className="absolute -right-8 bottom-1/4 bg-white/90 dark:bg-slate-800/90 backdrop-blur-md p-4 rounded-2xl shadow-xl dark:shadow-black/50 border border-slate-100/50 dark:border-slate-700/50 animate-float" style={{ animationDelay: '2s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/50 rounded-xl flex items-center justify-center">
                    <svg className="w-5 h-5 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Verified</p>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">Safe Escrow</p>
                  </div>
                </div>
              </div>
           </div>
        </div>
      </main>

      {/* Global generic animations & utility classes */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
          100% { transform: translateY(0px); }
        }
        .animate-fade-in-up {
          opacity: 0;
          animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
        .perspective-1000 {
          perspective: 1000px;
        }
        .transform-style-3d {
          transform-style: preserve-3d;
        }
        .glass-nav {
           background: rgba(255, 255, 255, 0.5);
        }
        .dark .glass-nav {
           background: rgba(10, 15, 25, 0.5);
        }
      `}</style>
    </div>
  );
};

export default Landing;
