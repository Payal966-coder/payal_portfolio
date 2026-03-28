import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    company: "LogicFirst Technologies",
    role: "Full Stack Intern",
    period: "Jan – May 2025",
    bullets: [
      "Developed RESTful APIs for multi-module enterprise applications",
      "Implemented MySQL integration with optimized query patterns",
      "Delivered responsive UI components under Agile workflows",
    ],
  },
  {
    company: "DigiconnUnite Pvt Ltd",
    role: "Web Development Intern",
    period: "Nov – Dec 2025",
    bullets: [
      "Designed responsive UI layouts from Figma mockups",
      "Built backend logic for dynamic content rendering",
    ],
  },
];

const ExperienceSection = () => (
  <section id="experience" className="py-28 relative">
    <div className="absolute inset-0 dot-pattern opacity-20" />
    <div className="container mx-auto px-6 relative z-10">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-3xl md:text-5xl font-bold text-center mb-16"
      >
        Work <span className="text-[#F59E0B]">Experience</span>
      </motion.h2>

      <div className="max-w-3xl mx-auto relative">
        {/* Timeline line */}
        <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-border" />

        {experiences.map((exp, i) => (
          <motion.div
            key={exp.company}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.2 }}
            className="relative pl-16 md:pl-20 mb-12 last:mb-0"
          >
            {/* Dot */}
            <div className="absolute left-4 md:left-6 top-1 w-4 h-4 rounded-full bg-[#F59E0B] neon-glow border-4 border-background" />

            <div className="glass-card p-6 hover-glow">
              <div className="flex items-center gap-2 mb-1">
                <Briefcase size={16} className="text-[#F59E0B]" />
                <span className="text-xs font-mono text-[#F59E0B] uppercase tracking-wider">
                  {exp.period}
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#F59E0B] mb-1">{exp.company}</h3>
              <p className="text-sm text-muted-foreground mb-4">{exp.role}</p>
              <ul className="space-y-2">
                {exp.bullets.map((b) => (
                  <li key={b} className="text-sm text-muted-[#F59E0B] flex gap-2">
                    <span className="text-[#F59E0B] mt-1 shrink-0">▸</span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ExperienceSection;
