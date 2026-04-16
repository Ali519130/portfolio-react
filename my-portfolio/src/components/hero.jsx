import { motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleMouseMove = (e) => {
    mouseX.set(e.clientX / window.innerWidth - 0.5);
    mouseY.set(e.clientY / window.innerHeight - 0.5);
  };

  const rotateX = useTransform(mouseY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-10, 10]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.4,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0, scale: 0.9 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 14,
      },
    },
  };

  const floatingItems = [
    "React Expert",
    "Shopify Pro",
    "Tailwind Master",
    "Frontend Architect",
  ];

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-black via-slate-900/50 to-amber-900/20 pt-20"
      onMouseMove={handleMouseMove}
    >
      {/* Animated Background Particles */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-gradient-to-r from-amber-400/15 via-orange-500/15 to-yellow-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/3 w-64 h-64 bg-gradient-to-b from-yellow-400/20 to-orange-400/20 rounded-full blur-3xl animate-bounce [animation-delay:1s]"></div>
        <div className="absolute top-1/2 -left-20 w-56 h-56 bg-gradient-to-t from-orange-400/20 to-amber-400/20 rounded-full blur-2xl animate-ping [animation-delay:2s]"></div>
      </div>

      {/* Main Content */}
      <motion.div
        className="max-w-6xl mx-auto px-4 text-center relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{
          perspective: "1000px",
          rotateX,
          rotateY,
        }}
      >
        {/* Floating Tech Elements */}
        <div className="absolute top-32 left-10 w-32 h-32 bg-gradient-to-r from-slate-800/50 to-amber-500/20 backdrop-blur-xl rounded-2xl border border-amber-400/30 animate-float1 blur-sm"></div>
        <div className="absolute top-1/2 right-20 w-24 h-24 bg-gradient-to-b from-orange-400/30 to-yellow-500/20 backdrop-blur-xl rounded-xl border border-amber-400/40 animate-float2 blur-sm"></div>
        <div className="absolute bottom-40 left-1/4 w-28 h-28 bg-gradient-to-t from-amber-400/20 to-transparent backdrop-blur-lg rounded-2xl border border-orange-500/30 animate-float3 blur-sm"></div>

        <motion.div variants={itemVariants}>
          <motion.h1
            className="text-7xl md:text-8xl lg:text-9xl font-black bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-500 bg-clip-text text-transparent mb-8 drop-shadow-4xl leading-tight"
          >
            HI, I'M ALI
          </motion.h1>
        </motion.div>

        <motion.div
          className="max-w-4xl mx-auto mb-16"
          variants={itemVariants}
        >
          <motion.h2
            className="text-2xl md:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-slate-200 via-slate-100 to-slate-300 bg-clip-text text-transparent mb-12 px-4 py-8 bg-slate-900/60 backdrop-blur-xl rounded-3xl border border-amber-400/30 shadow-2xl"
          >
            Frontend Architect | React Specialist | Shopify Expert | 3+ Years Building Futuristic Web Experiences
          </motion.h2>
        </motion.div>

        <motion.div
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          variants={itemVariants}
        >
          <motion.a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
            }}
            className="group relative bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-600 hover:from-amber-600 hover:via-orange-600 hover:to-yellow-700 text-black font-bold py-8 px-12 rounded-3xl text-2xl shadow-3xl hover:shadow-amber-500/50 hover:shadow-3xl transform hover:-translate-y-4 transition-all duration-500 border border-amber-400/50 backdrop-blur-sm overflow-hidden"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.96 }}
          >
            <span className="relative z-10">🚀 Get In Touch</span>
            <div className="absolute inset-0 bg-gradient-to-r from-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 -skew-x-3"></div>
          </motion.a>

          <motion.a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
            }}
            className="group relative bg-gradient-to-r from-slate-900/80 to-black/60 backdrop-blur-xl hover:from-amber-500/10 hover:to-orange-500/10 border border-amber-400/40 hover:border-amber-400/70 text-slate-200 font-bold py-8 px-12 rounded-3xl text-2xl shadow-2xl hover:shadow-amber-500/30 hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-400"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="relative z-10 group-hover:bg-gradient-to-r group-hover:from-amber-400 group-hover:to-orange-500 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
              👁️ View Projects
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-amber-400/20 to-orange-500/20 rounded-3xl blur-sm scale-105 opacity-0 group-hover:opacity-100 transition-all duration-400 -z-10"></div>
          </motion.a>
        </motion.div>

        {/* Floating Skill Tags */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mt-24"
          variants={containerVariants}
        >
          {floatingItems.map((skill, index) => (
            <motion.div
              key={skill}
              className="group relative px-8 py-4 bg-gradient-to-r from-slate-900/90 to-black/70 backdrop-blur-xl rounded-2xl border border-amber-400/40 shadow-xl hover:shadow-amber-500/50 hover:shadow-2xl hover:scale-110 hover:rotate-3 transition-all duration-500 hover:bg-gradient-to-r hover:from-amber-500/20 hover:to-orange-500/20"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <span className="font-bold text-lg bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-500 bg-clip-text text-transparent relative z-10">
                {skill}
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400/30 to-orange-500/30 rounded-2xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <style jsx>{`
        @keyframes float1 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        @keyframes float2 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(90deg); }
        }
        @keyframes float3 {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-25px) rotate(-90deg); }
        }
        .animate-float1 { animation: float1 6s ease-in-out infinite; }
        .animate-float2 { animation: float2 8s ease-in-out infinite; }
        .animate-float3 { animation: float3 7s ease-in-out infinite; }
      `}</style>
    </section>
  );
}

export default Hero;