import { motion } from "framer-motion";
import { GraduationCap, Star, Briefcase, ArrowRight } from "lucide-react";

const pillars = [
  {
    icon: GraduationCap,
    stage: "01",
    title: "Academy",
    subtitle: "Master Your Craft",
    description:
      "Structured courses in voice dubbing and illustration. Learn foundational techniques and advanced skills from curated, industry-relevant curriculum.",
    features: ["Dubbing & illustration tracks", "Progress tracking", "Portfolio-ready projects"],
    color: "text-teal",
    borderColor: "border-teal/20",
    bgGlow: "hover:shadow-[0_0_60px_-20px_hsl(170,50%,38%,0.2)]",
  },
  {
    icon: Star,
    stage: "02",
    title: "Portfolio & Reputation",
    subtitle: "Build Your Credential",
    description:
      "Showcase your work and earn a peer-verified reputation score (0–1000). Structured critiques from fellow artists drive meaningful growth.",
    features: ["Peer critique system", "Reputation score engine", "Tier badges (Emerging → Master)"],
    color: "text-primary",
    borderColor: "border-primary/20",
    bgGlow: "hover:shadow-[0_0_60px_-20px_hsl(43,95%,55%,0.2)]",
  },
  {
    icon: Briefcase,
    stage: "03",
    title: "Marketplace",
    subtitle: "Get Paid",
    description:
      "Clients discover and hire you based on portfolio quality and reputation. Escrow payments, auto-invoicing, and GDPR-compliant transactions built in.",
    features: ["Client discovery & filtering", "Escrow payments", "Automated invoicing"],
    color: "text-secondary",
    borderColor: "border-secondary/20",
    bgGlow: "hover:shadow-[0_0_60px_-20px_hsl(170,50%,38%,0.2)]",
  },
];

const PillarsSection = () => {
  return (
    <section id="pillars" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-4 block">
            The Core Value Loop
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Three Pillars. One Ecosystem.
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            A clear progression from learning to earning — all within one platform.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`group relative bg-gradient-card rounded-2xl p-8 border ${pillar.borderColor} transition-all duration-500 ${pillar.bgGlow}`}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-xs font-mono text-muted-foreground">{pillar.stage}</span>
                <div className="h-px flex-1 bg-border" />
                <pillar.icon className={`w-5 h-5 ${pillar.color}`} />
              </div>

              <h3 className="font-display text-2xl font-bold mb-1">{pillar.title}</h3>
              <p className={`text-sm font-medium ${pillar.color} mb-4`}>{pillar.subtitle}</p>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {pillar.description}
              </p>

              <ul className="space-y-2">
                {pillar.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <ArrowRight className={`w-3 h-3 ${pillar.color} shrink-0`} />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PillarsSection;
