import { Check, Star } from "lucide-react";
import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

const plans = [
  {
    name: "Monthly",
    price: "₹499",
    period: "/mo",
    features: ["Full gym access", "Group classes", "Locker room", "Free WiFi"],
    popular: false,
  },
  {
    name: "Quarterly",
    price: "₹1200",
    period: "/3mo",
    features: ["Everything in Monthly", "1 personal training session", "Nutrition guide", "Priority booking"],
    popular: false,
  },
  {
    name: "Yearly",
    price: "₹12000",
    period: "/yr",
    features: ["Everything in Quarterly", "Unlimited PT sessions", "Merchandise kit", "VIP lounge access"],
    popular: true,
  },
];

const PricingSection = () => (
  <section id="plans" className="section-padding bg-secondary/30">
    <div className="max-w-5xl mx-auto">
      <ScrollReveal>
        <div className="text-center mb-16">
          <p className="text-sm font-semibold tracking-[0.2em] uppercase neon-text-red mb-2">Membership</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold">Choose Your Plan</h2>
        </div>
      </ScrollReveal>

      <div className="grid md:grid-cols-3 gap-6">
        {plans.map((p, i) => (
          <ScrollReveal key={p.name} delay={i * 0.12}>
            <motion.div
              whileHover={{ scale: 1.04, y: -8 }}
              className={`glass-card rounded-2xl p-8 relative h-full flex flex-col ${
                p.popular ? "neon-border-blue border-2" : ""
              }`}
            >
              {p.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 gradient-primary text-primary-foreground text-xs font-bold px-4 py-1 rounded-full flex items-center gap-1">
                  <Star className="w-3 h-3" /> Most Popular
                </div>
              )}
              <h3 className="font-display text-2xl font-bold">{p.name}</h3>
              <div className="mt-4 mb-6">
                <span className="font-display text-5xl font-bold">{p.price}</span>
                <span className="text-muted-foreground">{p.period}</span>
              </div>
              <ul className="space-y-3 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-neon-blue flex-shrink-0" />
                    <span className="text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>
              <button
                className={`mt-8 w-full py-3 rounded-xl font-semibold transition-all hover:scale-105 ${
                  p.popular
                    ? "gradient-primary text-primary-foreground"
                    : "bg-muted text-foreground hover:bg-muted/80"
                }`}
              >
                Get Started
              </button>
            </motion.div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);

export default PricingSection;
