import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

const trainers = [
  { name: "Alex Rivera", role: "Strength & Conditioning", exp: "12 years", img: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=400&h=500&fit=crop" },
  { name: "Sarah Chen", role: "CrossFit & HIIT", exp: "8 years", img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=500&fit=crop" },
  { name: "Marcus Johnson", role: "Personal Training", exp: "10 years", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=400&h=500&fit=crop" },
  { name: "Elena Torres", role: "Yoga & Flexibility", exp: "6 years", img: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=500&fit=crop" },
];

const TrainersSection = () => (
  <section id="trainers" className="section-padding max-w-7xl mx-auto">
    <ScrollReveal>
      <div className="text-center mb-16">
        <p className="text-sm font-semibold tracking-[0.2em] uppercase neon-text-blue mb-2">Expert Coaches</p>
        <h2 className="font-display text-4xl md:text-5xl font-bold">Meet Our Trainers</h2>
      </div>
    </ScrollReveal>

    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {trainers.map((t, i) => (
        <ScrollReveal key={t.name} delay={i * 0.1}>
          <motion.div
            whileHover={{ rotateY: 5, rotateX: -5, scale: 1.03 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="glass-card rounded-2xl overflow-hidden group cursor-pointer"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="h-64 overflow-hidden">
              <img src={t.img} alt={t.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
            </div>
            <div className="p-5">
              <h3 className="font-display text-xl font-bold">{t.name}</h3>
              <p className="text-neon-blue text-sm font-medium">{t.role}</p>
              <p className="text-muted-foreground text-xs mt-1">{t.exp} experience</p>
            </div>
          </motion.div>
        </ScrollReveal>
      ))}
    </div>
  </section>
);

export default TrainersSection;
