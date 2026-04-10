import { Flame, Heart, Zap } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const features = [
  { icon: Zap, title: "Strength", desc: "Build raw power with expert-designed programs", color: "text-neon-blue" },
  { icon: Heart, title: "Endurance", desc: "Push your cardiovascular limits to new heights", color: "text-neon-red" },
  { icon: Flame, title: "Flexibility", desc: "Unlock your body's full range of motion", color: "text-neon-blue" },
];

const AboutSection = () => (
  <section id="about" className="section-padding max-w-7xl mx-auto">
    <ScrollReveal>
      <div className="text-center mb-16">
        <p className="text-sm font-semibold tracking-[0.2em] uppercase neon-text-blue mb-2">Who We Are</p>
        <h2 className="font-display text-4xl md:text-5xl font-bold">More Than a Gym</h2>
        <p className="mt-4 text-muted-foreground max-w-2xl mx-auto text-lg">
          Founded in 2018, IronPulse is a community of athletes, dreamers, and fighters who believe the body is a machine — and we're here to upgrade it.
        </p>
      </div>
    </ScrollReveal>

    <div className="grid md:grid-cols-3 gap-8">
      {features.map((f, i) => (
        <ScrollReveal key={f.title} delay={i * 0.15}>
          <div className="glass-card rounded-2xl p-8 text-center group hover:border-neon-blue/30 transition-all duration-300 hover:scale-105">
            <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-6 group-hover:shadow-lg group-hover:shadow-primary/20 transition-shadow">
              <f.icon className="w-8 h-8 text-primary-foreground" />
            </div>
            <h3 className="font-display text-2xl font-bold mb-3">{f.title}</h3>
            <p className="text-muted-foreground">{f.desc}</p>
          </div>
        </ScrollReveal>
      ))}
    </div>
  </section>
);

export default AboutSection;
