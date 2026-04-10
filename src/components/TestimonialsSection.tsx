import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const testimonials = [
  { name: "David K.", text: "IronPulse completely changed my life. I lost 30lbs in 4 months and gained confidence I never knew I had.", role: "Member since 2022" },
  { name: "Jessica M.", text: "The trainers here are world-class. Every session pushes me further than I thought possible.", role: "CrossFit enthusiast" },
  { name: "Ryan T.", text: "Best gym investment I've ever made. The community, equipment, and coaching are unmatched.", role: "Member since 2021" },
  { name: "Priya S.", text: "From zero pull-ups to 15 in six months. The personal training program is incredible.", role: "Strength trainee" },
];

const TestimonialsSection = () => {
  const [idx, setIdx] = useState(0);
  const prev = () => setIdx((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setIdx((i) => (i + 1) % testimonials.length);
  const t = testimonials[idx];

  return (
    <section id="testimonials" className="section-padding max-w-4xl mx-auto">
      <ScrollReveal>
        <div className="text-center mb-12">
          <p className="text-sm font-semibold tracking-[0.2em] uppercase neon-text-blue mb-2">Testimonials</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold">What Members Say</h2>
        </div>
      </ScrollReveal>

      <ScrollReveal>
        <div className="glass-card rounded-2xl p-8 md:p-12 relative text-center">
          <Quote className="w-10 h-10 text-neon-blue/30 mx-auto mb-6" />
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-lg md:text-xl text-foreground leading-relaxed mb-6">"{t.text}"</p>
              <p className="font-display text-xl font-bold">{t.name}</p>
              <p className="text-muted-foreground text-sm">{t.role}</p>
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-4 mt-8">
            <button onClick={prev} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary/20 transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={next} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary/20 transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="flex justify-center gap-2 mt-4">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setIdx(i)} className={`w-2 h-2 rounded-full transition-all ${i === idx ? "bg-neon-blue w-6" : "bg-muted-foreground/30"}`} />
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
};

export default TestimonialsSection;
