// components/Contact.jsx
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    toast.success("Message transmitted successfully! 🚀");
    reset();
  };

  return (
    <motion.section
      id="contact"
      className="min-h-screen py-20 px-4 relative overflow-hidden bg-gradient-to-br from-black via-slate-900/50 to-orange-900/20"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-amber-400/20 via-orange-500/20 to-yellow-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 right-20 w-60 h-60 bg-gradient-to-b from-yellow-400/15 to-orange-400/15 rounded-full blur-2xl animate-bounce [animation-delay:1s]"></div>
        <div className="absolute -bottom-40 left-20 w-72 h-72 bg-gradient-to-l from-orange-400/20 to-amber-400/20 rounded-full blur-3xl animate-pulse [animation-delay:2s]"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h2 
            className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-500 bg-clip-text text-transparent mb-6 drop-shadow-2xl"
          >
            LET'S CONNECT
          </motion.h2>
          <motion.p 
            className="text-xl text-slate-300 max-w-2xl mx-auto"
          >
            Ready to build something extraordinary? Transmit your project details.
          </motion.p>
        </motion.div>

        <motion.form 
          onSubmit={handleSubmit(onSubmit)}
          className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Name Field */}
          <motion.div className="group relative" whileHover={{ scale: 1.02 }}>
            <label className="block text-slate-300 font-semibold mb-3 text-lg bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
              Your Name
            </label>
            <input
              {...register("name", { required: "Name is required" })}
              className="w-full px-6 py-5 bg-gradient-to-r from-slate-900/80 to-black/60 backdrop-blur-xl rounded-2xl border border-amber-500/30 shadow-xl focus:border-amber-400/60 focus:shadow-amber-500/25 transition-all duration-300 text-white placeholder-slate-400 peer"
              placeholder="Enter your name"
            />
            {errors.name && (
              <motion.p 
                className="text-red-400 text-sm mt-2 absolute -bottom-3 left-0"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                {errors.name.message}
              </motion.p>
            )}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-amber-500/5 to-orange-500/5 backdrop-blur-sm border border-amber-400/20 pointer-events-none group-hover:opacity-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </motion.div>

          {/* Email Field */}
          <motion.div className="group relative" whileHover={{ scale: 1.02 }}>
            <label className="block text-slate-300 font-semibold mb-3 text-lg bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
              Your Email
            </label>
            <input
              type="email"
              {...register("email", { 
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Invalid email address"
                }
              })}
              className="w-full px-6 py-5 bg-gradient-to-r from-slate-900/80 to-black/60 backdrop-blur-xl rounded-2xl border border-amber-500/30 shadow-xl focus:border-amber-400/60 focus:shadow-amber-500/25 transition-all duration-300 text-white placeholder-slate-400 peer"
              placeholder="your@email.com"
            />
            {errors.email && (
              <motion.p 
                className="text-red-400 text-sm mt-2 absolute -bottom-3 left-0"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                {errors.email.message}
              </motion.p>
            )}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-amber-500/5 to-orange-500/5 backdrop-blur-sm border border-amber-400/20 pointer-events-none group-hover:opacity-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </motion.div>

          {/* Message Field */}
          <motion.div className="md:col-span-2 group relative" whileHover={{ scale: 1.02 }}>
            <label className="block text-slate-300 font-semibold mb-3 text-lg bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
              Your Message
            </label>
            <textarea
              {...register("message", { required: "Message is required" })}
              rows={6}
              className="w-full px-6 py-5 bg-gradient-to-r from-slate-900/80 to-black/60 backdrop-blur-xl rounded-2xl border border-amber-500/30 shadow-xl focus:border-amber-400/60 focus:shadow-amber-500/25 resize-vertical transition-all duration-300 text-white placeholder-slate-400 peer"
              placeholder="Tell me about your project..."
            />
            {errors.message && (
              <motion.p 
                className="text-red-400 text-sm mt-2 absolute -bottom-3 left-0"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                {errors.message.message}
              </motion.p>
            )}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-amber-500/5 to-orange-500/5 backdrop-blur-sm border border-amber-400/20 pointer-events-none group-hover:opacity-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </motion.div>

          {/* Submit Button */}
          <motion.button
            type="submit"
            className="md:col-span-2 group relative bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-600 hover:from-amber-600 hover:via-orange-600 hover:to-yellow-700 text-black font-bold py-6 px-12 rounded-3xl text-xl shadow-2xl hover:shadow-amber-500/50 hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 border border-amber-400/50 backdrop-blur-sm overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="relative z-10">Transmit Message 🚀</span>
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </motion.button>
        </motion.form>
      </div>
    </motion.section>
  );
}

export default Contact;