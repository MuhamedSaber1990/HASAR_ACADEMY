import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const CtaSection = () => {
  return (
    <section id="join" className="py-32 px-6 bg-gradient-dark">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">
            Ready to Turn Your
            <br />
            Craft Into a <span className="text-gradient-gold">Career</span>?
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Join the waitlist for early access to Hasar Academy. Be among the first
            voice dubbing artists and illustrators to build a reputation that pays.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#"
              className="group px-10 py-4 rounded-lg bg-primary text-primary-foreground font-bold text-lg flex items-center gap-3 hover:opacity-90 transition-opacity glow-gold"
            >
              Join the Waitlist
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <p className="text-xs text-muted-foreground mt-6">
            Free to join · No credit card required · Launch coming soon
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default CtaSection;
