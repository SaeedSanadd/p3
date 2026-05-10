import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section className="min-h-screen py-32 px-4 md:px-20 flex flex-col items-center justify-center relative overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[120px] z-[-1] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="text-center z-10 w-full max-w-4xl glass p-12 md:p-20 rounded-[3rem]"
      >
        <h2 className="text-5xl md:text-7xl font-bold mb-6">
          Let's Create a <span className="text-gradient">Universe</span>
        </h2>
        <p className="text-gray-400 text-lg md:text-xl mb-12 max-w-2xl mx-auto">
          Whether you have a project in mind or just want to say hi, my inbox is always open. Let's build something extraordinary together.
        </p>

        <form className="space-y-6 max-w-xl mx-auto text-left">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm text-gray-400 font-mono uppercase tracking-wider pl-4">Name</label>
              <input 
                type="text" 
                className="w-full bg-black/20 border border-white/10 rounded-full px-6 py-4 text-white focus:outline-none focus:border-purple-500 transition-colors hover-target"
                placeholder="John Doe"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-gray-400 font-mono uppercase tracking-wider pl-4">Email</label>
              <input 
                type="email" 
                className="w-full bg-black/20 border border-white/10 rounded-full px-6 py-4 text-white focus:outline-none focus:border-purple-500 transition-colors hover-target"
                placeholder="john@example.com"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm text-gray-400 font-mono uppercase tracking-wider pl-4">Message</label>
            <textarea 
              rows="4"
              className="w-full bg-black/20 border border-white/10 rounded-3xl px-6 py-4 text-white focus:outline-none focus:border-purple-500 transition-colors resize-none hover-target"
              placeholder="Tell me about your project..."
            ></textarea>
          </div>

          <div className="pt-4 flex justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="glass px-12 py-4 rounded-full text-white font-medium tracking-wide hover-target relative overflow-hidden group w-full md:w-auto"
            >
              <span className="relative z-10">Send Transmission</span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/50 to-pink-600/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.button>
          </div>
        </form>

      </motion.div>

      <footer className="absolute bottom-8 text-gray-500 text-sm font-mono tracking-widest text-center w-full">
        <p>© {new Date().getFullYear()} DIGITAL COSMOS. ALL RIGHTS RESERVED.</p>
      </footer>
    </section>
  );
};

export default Contact;
