// components/Footer.jsx
import { motion } from "framer-motion";

function Footer() {
  return (
    <motion.footer
      className="py-16 px-4 relative overflow-hidden bg-gradient-to-t from-black via-slate-900/80 to-transparent"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute -top-40 -left-40 w-72 h-72 bg-gradient-to-r from-amber-400/10 to-orange-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-l from-orange-400/10 to-yellow-500/10 rounded-full blur-3xl animate-pulse [animation-delay:1s]"></div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10 text-center">
        <motion.div 
          className="mb-12"
          whileHover={{ scale: 1.05 }}
        >
          <h3 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-500 bg-clip-text text-transparent mb-4 drop-shadow-2xl">
            ALI_DEV
          </h3>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">
            Frontend Architect | Building the Future of Web Experiences
          </p>
        </motion.div>

        <motion.div 
          className="flex justify-center space-x-8 mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {["GitHub", "LinkedIn", "Twitter"].map((platform) => (
            <motion.a
              key={platform}
              href="#"
              className="group relative px-8 py-4 bg-gradient-to-r from-slate-900/80 to-black/60 backdrop-blur-xl rounded-2xl border border-amber-400/30 shadow-xl hover:shadow-amber-500/40 hover:scale-110 transition-all duration-300 hover:bg-gradient-to-r hover:from-amber-500/10 hover:to-orange-500/10"
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="font-bold text-slate-200 group-hover:bg-gradient-to-r group-hover:from-amber-400 group-hover:to-orange-500 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                {platform}
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-amber-400/20 to-orange-500/20 rounded-2xl blur-sm scale-105 -z-10 group-hover:opacity-100 opacity-50 transition-opacity duration-300"></div>
            </motion.a>
          ))}
        </motion.div>

        <motion.div 
          className="bg-gradient-to-r from-slate-900/70 to-black/50 backdrop-blur-xl rounded-2xl border border-amber-400/30 p-8 shadow-2xl"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <p className="text-slate-400 text-lg">
            © {new Date().getFullYear()} Ali Dev. All rights reserved. | Built with React & Framer Motion
          </p>
        </motion.div>
      </div>
    </motion.footer>
  );
}

export default Footer;