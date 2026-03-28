import { motion } from "framer-motion";
import { Mail, MapPin, Send } from "lucide-react";

const ContactSection = () => (
  <section id="contact" className="py-28 relative">
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl mx-auto text-center"
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-6">
          Let's <span className="text-[#F59E0B]">Connect</span>
        </h2>
        <p className="text-muted-foreground text-lg mb-12">
          Have a project in mind or want to collaborate? I'd love to hear from you.
        </p>

        <div className="glass-card p-8 md:p-12 hover-glow">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50">
              <Mail size={20} className="text-[#F59E0B] shrink-0" />
              <div className="text-left">
                <p className="text-xs text-muted-foreground">Email</p>
                <p className="text-sm text-[#F59E0B] font-medium">saxenapayal1129@gmail.com</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50">
              <MapPin size={20} className="text-[#F59E0B] shrink-0" />
              <div className="text-left">
                <p className="text-xs text-muted-foreground">Location</p>
                <p className="text-sm text-[#F59E0B] font-medium">India</p>
              </div>
            </div>
          </div>

          <a
            href="mailto:saxenapayal1129@gmail.com"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-[#F59E0B] text-primary-foreground font-semibold neon-glow hover:[#F59E0B] transition-shadow duration-300"
          >
            <Send size={18} />
            Send a Message
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

export default ContactSection;
