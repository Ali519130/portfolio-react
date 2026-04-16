import { motion } from "framer-motion";

function Projects() {
  const projects = [
    {
      title: "E-commerce Store",
      desc: "Advanced Shopify store with custom product pages, payment integration, and headless CMS",
      tags: ["Shopify", "Liquid", "JavaScript", "React"],
      gradient: "from-emerald-400/20 via-teal-500/20 to-emerald-400/10",
      glow: "from-emerald-400 to-teal-600"
    },
    {
      title: "Portfolio Platform",
      gradient: "from-purple-400/20 via-pink-500/20 to-purple-400/10",
      desc: "Dynamic portfolio built with Next.js 14, Tailwind v4, and Framer Motion animations",
      tags: ["React", "Tailwind CSS", "Next.js", "Framer Motion"],
      glow: "from-purple-400 to-pink-600"
    },
    {
      title: "SaaS Landing Page",
      gradient: "from-cyan-400/20 via-blue-500/20 to-cyan-400/10",
      desc: "High-converting landing page with scroll-triggered animations and A/B testing integration",
      tags: ["HTML", "CSS", "JavaScript", "GSAP"],
      glow: "from-cyan-400 to-blue-600"
    }
  ];

  return (
    <motion.section
      id="projects"
      className="min-h-screen py-20 px-4 relative overflow-hidden bg-gradient-to-br from-black via-slate-900/50 to-amber-900/20"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-10 w-72 h-72 bg-gradient-to-r from-amber-400/15 via-orange-500/15 to-yellow-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-20 w-64 h-64 bg-gradient-to-b from-yellow-400/20 to-orange-400/20 rounded-full blur-3xl animate-bounce [animation-delay:1s]"></div>
        <div className="absolute top-1/2 -left-20 w-56 h-56 bg-gradient-to-t from-orange-400/20 to-amber-400/20 rounded-full blur-2xl animate-ping [animation-delay:2s]"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div 
          className="text-center mb-24"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2 
            className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-500 bg-clip-text text-transparent mb-6 drop-shadow-2xl"
          >
            PROJECTS SHOWCASE
          </motion.h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              className="group relative"
              initial={{ opacity: 0, y: 60, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ y: -20, scale: 1.05 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-slate-900/20 to-black/40 backdrop-blur-xl rounded-3xl border border-amber-400/30 shadow-2xl group-hover:shadow-amber-500/40 group-hover:shadow-3xl transition-all duration-700 pointer-events-none"></div>
              <div className="relative h-96 bg-gradient-to-br from-slate-900/90 to-black/70 backdrop-blur-2xl rounded-3xl border border-amber-400/40 p-8 shadow-2xl group-hover:shadow-amber-500/50 hover:shadow-3xl overflow-hidden transition-all duration-700 cursor-pointer hover:bg-gradient-to-br hover:from-slate-800/80 hover:to-amber-500/5">
                {/* Gradient Background */}
                <div className={`absolute inset-0 ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-sm -z-10 scale-110`}></div>
                
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-amber-500/0 via-amber-500/20 to-orange-500/0 opacity-0 group-hover:opacity-100 transition-all duration-700 blur-xl -z-10 animate-pulse [animation-delay:0.5s]"></div>
                
                <div className="relative z-20 h-full flex flex-col">
                  <motion.h3 
                    className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-500 bg-clip-text text-transparent mb-6 group-hover:scale-105 transition-transform duration-300"
                    whileHover={{ scale: 1.05 }}
                  >
                    {project.title}
                  </motion.h3>
                  
                  <p className="text-slate-300 text-lg mb-8 flex-1 group-hover:text-slate-200 transition-colors duration-300">
                    {project.desc}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <motion.span
                        key={tag}
                        className="px-4 py-2 bg-gradient-to-r from-slate-800/80 to-amber-500/20 backdrop-blur-sm rounded-xl border border-amber-400/40 text-sm font-semibold text-slate-300 group-hover:bg-gradient-to-r group-hover:from-amber-500/30 group-hover:to-orange-500/30 group-hover:text-amber-200 transition-all duration-300 hover:scale-105"
                        whileHover={{ scale: 1.1 }}
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                  
                  {/* Hover Shine Effect */}
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 translate-x-[-100%] group-hover:translate-x-[100%]"></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}

export default Projects;