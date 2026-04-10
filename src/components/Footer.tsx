import { Zap } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border py-10 px-4">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-2 font-display text-lg font-bold">
        <Zap className="w-5 h-5 text-neon-blue" />
        <span>IRON</span><span className="neon-text-blue">PULSE</span>
      </div>
      <p className="text-muted-foreground text-sm">© 2026 IronPulse Fitness. All rights reserved.</p>
      <div className="flex gap-6">
        {["Instagram", "Twitter", "YouTube"].map((s) => (
          <a key={s} href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">{s}</a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
