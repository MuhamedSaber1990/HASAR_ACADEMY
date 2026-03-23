import { motion } from "framer-motion";
import { Mic2, PenTool, Users } from "lucide-react";

const audiences = [
  {
    icon: Mic2,
    title: "Voice Dubbing Artists",
    description:
      "Aspiring and professional voice actors specializing in dubbing for animation, film, games, and audiobooks.",
    painPoint: "No centralized platform combines dubbing education with professional gig opportunities.",
    color: "text-primary",
  },
  {
    icon: PenTool,
    title: "Visual Illustrators",
    description:
      "Digital and traditional illustrators working in character art, concept art, manga, and book illustration.",
    painPoint: "Generic platforms lack the community critique infrastructure that drives professional growth.",
    color: "text-teal",
  },
  {
    icon: Users,
    title: "Clients & Studios",
    description:
      "Studios, publishers, indie game developers, and content creators seeking vetted creative talent.",
    painPoint: "No specialized hiring platform with community-verified reputation scores for these niches.",
    color: "text-secondary",
  },
];

const AudienceSection = () => {
  return (
    <section className="py-32 px-6 bg-gradient-dark">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-4 block">
            Who It's For
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Built for <span className="text-gradient-gold">Serious</span> Creatives
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto text-lg">
            Niche-first. No generic creators. Just dubbing artists, illustrators, and the clients who need them.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {audiences.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="text-center"
            >
              <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-5">
                <a.icon className={`w-6 h-6 ${a.color}`} />
              </div>
              <h3 className="font-display text-xl font-bold mb-3">{a.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">{a.description}</p>
              <div className="border-t border-border pt-4">
                <p className="text-xs text-muted-foreground italic">
                  <span className="text-primary font-semibold not-italic">Pain point: </span>
                  {a.painPoint}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AudienceSection;
