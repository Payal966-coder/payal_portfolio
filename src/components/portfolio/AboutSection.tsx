import { motion } from "framer-motion";
import { Code2, Server, Shield } from "lucide-react";

const highlights = [
  { icon: Code2, label: "Frontend", desc: "React, Tailwind, ES6+" },
  { icon: Server, label: "Backend", desc: "Node.js, Express, MySQL" },
  { icon: Shield, label: "Security", desc: "JWT, REST APIs, Git" },
];

const AboutSection = () => (
  <section id="about" className="py-28 relative">
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto text-center mb-16"
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-6">
          About <span className="text-[#F59E0B]">Me</span>
        </h2>
        <p className="text-muted-foreground leading-relaxed text-lg">
          Results-oriented developer with 6+ months of internship experience. Expert in building
          high-performance UIs with React and robust backends with Node.js & MySQL. Proficient in
          JWT Authentication, RESTful APIs, and Git-based collaboration.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
        {highlights.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className="glass-card p-6 text-center hover-glow"
          >
            <div className="w-12 h-12 rounded-xl bg-[#F59E0B]/10 flex items-center justify-center mx-auto mb-4">
              <item.icon size={24} className="text-[#F59E0B]" />
            </div>
            <h3 className="font-semibold text-foreground mb-1">{item.label}</h3>
            <p className="text-sm text-muted-foreground">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default AboutSection;
