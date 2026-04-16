// components/About.jsx
import { motion } from "framer-motion";

function About() {
  const skills = ["HTML", "CSS", "JavaScript", "React", "Tailwind", "Shopify"];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 14
      }
    }
  };

  return (
    <motion.section
      id="about"
      className="min-h-screen py-20 px-4 relative overflow-hidden bg-gradient-to-br from-black via-slate-900/50 to-amber-900/20"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={containerVariants}
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-amber-400/20 to-orange-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-r from-orange-400/20 to-yellow-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-yellow-400/10 to-orange-400/10 rounded-full blur-2xl animate-ping"></div>
      </div>

      <motion.div 
        className="max-w-6xl mx-auto relative z-10"
        variants={itemVariants}
      >
        <motion.div 
          className="text-center mb-24"
          variants={itemVariants}
        >
          <motion.h2 
            className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-500 bg-clip-text text-transparent mb-6 drop-shadow-2xl"
            variants={itemVariants}
          >
            ABOUT ME
          </motion.h2>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
        >
          {/* Profile Card */}
          <motion.div
            className="relative group"
            variants={itemVariants}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-orange-500/5 backdrop-blur-xl rounded-3xl border border-amber-500/20 shadow-2xl group-hover:shadow-amber-500/25 transition-all duration-500 group-hover:scale-105 group-hover:rotate-1"></div>
            <div className="relative bg-gradient-to-br from-slate-900/80 to-black/60 backdrop-blur-2xl rounded-3xl border border-amber-400/30 p-8 md:p-12 shadow-2xl">
              <div className="absolute top-4 right-4 w-24 h-24 bg-gradient-to-r from-amber-400/20 to-orange-500/20 rounded-2xl blur-xl group-hover:scale-110 transition-transform duration-300"></div>
              <motion.h3 
                className="text-3xl font-bold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent mb-6"
                variants={itemVariants}
              >
                Frontend Architect
              </motion.h3>
              <motion.p 
                className="text-slate-300 text-lg leading-relaxed mb-6"
                variants={itemVariants}
              >
                Passionate developer with 3+ years crafting pixel-perfect, performant web applications. 
                Specializing in React ecosystems, Tailwind utility-first design, and Shopify commerce solutions.
              </motion.p>
              <motion.p 
                className="text-slate-400 text-lg"
                variants={itemVariants}
              >
                I build accessible, scalable UIs that drive business growth with modern tooling and best practices.
              </motion.p>
            </div>
          </motion.div>

          {/* Skills Grid */}
          <motion.div variants={itemVariants}>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill}
                  className="group relative"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -8, scale: 1.05 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-orange-500/10 backdrop-blur-sm rounded-2xl border border-amber-400/30 shadow-lg group-hover:shadow-amber-500/40 transition-all duration-300 blur-sm -m-2"></div>
                  <div className="relative bg-gradient-to-br from-slate-900/90 to-black/70 backdrop-blur-xl rounded-2xl border border-amber-400/40 p-6 shadow-xl group-hover:shadow-2xl group-hover:border-amber-400/60 transition-all duration-300">
                    <div className="text-2xl font-bold bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-500 bg-clip-text text-transparent text-center">
                      {skill}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}

export default About;