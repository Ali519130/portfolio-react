import { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" }
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 90; // Balanced offset for the floating pill
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      setIsOpen(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      // Background transformation effect
      setScrolled(window.scrollY > 20);

      // Active section detection
      const scrollPosition = window.scrollY + 180;
      navItems.forEach(({ id }) => {
        const element = document.getElementById(id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(id);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 w-full z-[100] transition-all duration-500 px-4 pt-6 lg:px-10">
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        // THE CORE GLASS EFFECT CLASS
        className={`relative mx-auto max-w-6xl transition-all duration-500 rounded-full border border-white/10 ${
          scrolled 
            ? "bg-slate-900/60 backdrop-blur-xl shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] py-3 px-8" 
            : "bg-transparent border-transparent py-5 px-6"
        } 
        // Polished Edge Highlights
        before:absolute before:inset-x-0 before:top-0 before:h-px before:rounded-full before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent before:content-['']
        after:absolute after:inset-x-0 after:-bottom-px after:h-px after:rounded-full after:bg-gradient-to-r after:from-transparent after:via-white/5 after:to-transparent after:content-['']
        `}
      >
        <div className="flex items-center justify-between">
        {/* Logo */}
<motion.div
  whileHover={{ scale: 1.05 }}
  className="group cursor-pointer flex items-center gap-3"
  onClick={() => scrollToSection("home")}
>
  {/* Circular Initial Badge */}
  <div className="w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-br from-amber-400 via-orange-400 to-yellow-500 shadow-lg shadow-amber-500/30 group-hover:shadow-amber-500/50 transition-all duration-300">
    <span className="font-bold text-lg text-slate-950">A</span>
  </div>

  {/* Text Logo */}
  <div className="flex flex-col">
    <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-amber-300 via-orange-300 to-yellow-400 bg-clip-text text-transparent">
      ALI<span className="text-amber-400">_</span>DEV
    </span>
    <span className="text-xs text-amber-400/80 tracking-widest">FRONTEND ARCHITECT</span>
  </div>
</motion.div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-5 py-2.5 text-sm font-medium transition-colors duration-300 rounded-full ${
                  activeSection === item.id 
                    ? "text-amber-300" 
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.div
                    layoutId="nav-active-pill"
                    className="absolute inset-0 bg-white/5 rounded-full -z-10 border border-white/10"
                    transition={{ type: "spring", bounce: 0.15, duration: 0.6 }}
                  />
                )}
              </button>
            ))}
            <button 
              onClick={() => scrollToSection("contact")}
              className="ml-6 px-6 py-2.5 bg-amber-500 text-slate-950 text-sm font-bold rounded-full hover:bg-amber-400 hover:shadow-[0_0_25px_rgba(245,158,11,0.35)] transition-all"
            >
              Hire Me
            </button>
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -10 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -10 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden overflow-hidden"
            >
              <div className="flex flex-col gap-2 pt-6 pb-2 border-t border-white/5 mt-5">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`py-3.5 px-5 rounded-2xl text-left transition-all ${
                      activeSection === item.id 
                        ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" 
                        : "text-slate-300 hover:bg-white/5"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}

export default Navbar;