import { motion } from "framer-motion";
import HeroScene from "./HeroScene";

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
    <HeroScene />
    <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/60 to-background" />

    <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-sm md:text-base font-semibold tracking-[0.3em] uppercase neon-text-blue mb-4"
      >
        Welcome to IronPulse
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tight"
      >
        Transform Your Body,
        <br />
        <span className="text-gradient-blue">Elevate Your Life</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-6 text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto"
      >
        Premium fitness training with world-class coaches. Push limits. Break barriers. Become unstoppable.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
      >
        <a href="#plans" className="gradient-primary text-primary-foreground px-8 py-4 rounded-xl font-semibold text-lg hover:opacity-90 transition-all hover:scale-105">
          Join Now
        </a>
        <a href="#plans" className="glass-card border border-border px-8 py-4 rounded-xl font-semibold text-lg text-foreground hover:border-neon-blue/50 transition-all hover:scale-105">
          View Plans
        </a>
      </motion.div>
    </div>

    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.5 }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2"
    >
      <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/40 flex justify-center pt-2">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-1.5 h-1.5 rounded-full bg-neon-blue"
        />
      </div>
    </motion.div>
  </section>
);

export default HeroSection;
