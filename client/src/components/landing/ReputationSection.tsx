import { motion } from "framer-motion";

const tiers = [
  { name: "Emerging", range: "0–249", width: "25%", color: "bg-muted-foreground" },
  { name: "Developing", range: "250–499", width: "50%", color: "bg-teal" },
  { name: "Established", range: "500–749", width: "75%", color: "bg-secondary" },
  { name: "Master", range: "750–1000", width: "100%", color: "bg-primary" },
];

const ReputationSection = () => {
  return (
    <section id="portfolio" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-4 block">
              Reputation System
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Your Reputation Is Your <span className="text-gradient-gold">Currency</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              Every artist earns a single Reputation Score (0–1000) based on portfolio quality,
              critique contributions, community engagement, and completed projects. It's peer-driven,
              AI-assisted, and publicly visible — a verifiable professional credential.
            </p>

            <div className="space-y-3">
              {[
                "Quality of portfolio pieces received",
                "Quality of critiques given to peers",
                "Community forum engagement",
                "Completed marketplace projects",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-sm text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — tier visualization */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-card rounded-2xl p-8 border-glow"
          >
            <h3 className="font-display text-lg font-semibold mb-8 text-center">
              Reputation Tiers
            </h3>
            <div className="space-y-6">
              {tiers.map((tier, i) => (
                <motion.div
                  key={tier.name}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-semibold">{tier.name}</span>
                    <span className="text-xs text-muted-foreground font-mono">{tier.range}</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full ${tier.color}`}
                      initial={{ width: 0 }}
                      whileInView={{ width: tier.width }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.3 + i * 0.15, ease: "easeOut" }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-border">
              <p className="text-xs text-muted-foreground text-center leading-relaxed">
                Scores recalculated asynchronously via background jobs —
                <br />
                no gaming, no shortcuts, just genuine craft.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ReputationSection;
