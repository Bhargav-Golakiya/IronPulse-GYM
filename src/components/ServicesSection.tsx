import { Dumbbell, Activity, User, Swords } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const services = [
  { icon: Dumbbell, title: "Weight Training", desc: "Sculpt and strengthen with progressive overload programs tailored to your goals." },
  { icon: Activity, title: "Cardio Training", desc: "High-intensity intervals and endurance sessions to torch calories and build stamina." },
  { icon: User, title: "Personal Training", desc: "1-on-1 coaching with certified trainers for maximum accountability and results." },
  { icon: Swords, title: "CrossFit", desc: "Functional fitness combining strength, agility, and endurance in every WOD." },
];

const ServicesSection = () => (
  <section id="services" className="section-padding bg-secondary/30">
    <div className="max-w-7xl mx-auto">
      <ScrollReveal>
        <div className="text-center mb-16">
          <p className="text-sm font-semibold tracking-[0.2em] uppercase neon-text-red mb-2">What We Offer</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold">Our Services</h2>
        </div>
      </ScrollReveal>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((s, i) => (
          <ScrollReveal key={s.title} delay={i * 0.1}>
            <div className="glass-card rounded-2xl p-6 group hover:neon-border-blue transition-all duration-500 cursor-pointer h-full hover:-translate-y-2">
              <div className="w-14 h-14 rounded-xl bg-muted flex items-center justify-center mb-5 group-hover:gradient-primary transition-all duration-300">
                <s.icon className="w-7 h-7 text-neon-blue group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="font-display text-xl font-bold mb-2">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
