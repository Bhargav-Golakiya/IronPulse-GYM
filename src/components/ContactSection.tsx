import { Mail, MapPin, Phone } from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import { useState } from "react";

const ContactSection = () => {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="section-padding bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-sm font-semibold tracking-[0.2em] uppercase neon-text-red mb-2">Get In Touch</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold">Contact Us</h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-10">
          <ScrollReveal>
            <form
              onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
              className="glass-card rounded-2xl p-8 space-y-5"
            >
              {submitted ? (
                <div className="text-center py-8">
                  <p className="text-2xl font-display font-bold neon-text-blue">Message Sent!</p>
                  <p className="text-muted-foreground mt-2">We'll get back to you soon.</p>
                </div>
              ) : (
                <>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground mb-1 block">Name</label>
                    <input required className="w-full bg-muted border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition" placeholder="Your name" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground mb-1 block">Email</label>
                    <input required type="email" className="w-full bg-muted border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition" placeholder="your@email.com" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-muted-foreground mb-1 block">Message</label>
                    <textarea required rows={4} className="w-full bg-muted border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition resize-none" placeholder="How can we help?" />
                  </div>
                  <button type="submit" className="w-full gradient-primary text-primary-foreground py-3 rounded-xl font-semibold hover:opacity-90 transition-all hover:scale-[1.02]">
                    Send Message
                  </button>
                </>
              )}
            </form>
          </ScrollReveal>

          <ScrollReveal delay={0.15}>
            <div className="space-y-6">
              {[
                { icon: MapPin, label: "Location", value: "123 Iron Street, Fitness District, NY 10001" },
                { icon: Phone, label: "Phone", value: "+1 (555) 123-4567" },
                { icon: Mail, label: "Email", value: "hello@ironpulse.com" },
              ].map((c) => (
                <div key={c.label} className="glass-card rounded-xl p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center flex-shrink-0">
                    <c.icon className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{c.label}</p>
                    <p className="text-muted-foreground text-sm">{c.value}</p>
                  </div>
                </div>
              ))}

              <div className="glass-card rounded-xl overflow-hidden h-48">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.18!2d-73.985!3d40.748!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQ0JzUyLjgiTiA3M8KwNTknMDYuMCJX!5e0!3m2!1sen!2sus!4v1"
                  width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                  title="IronPulse Location"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
