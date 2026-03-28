import { motion } from "framer-motion";

const skillGroups = [
  {
    title: "Frontend",
    skills: ["React.js", "Tailwind CSS", "JavaScript (ES6+)", "HTML5", "CSS3", "Bootstrap"],
  },
  {
    title: "Backend & DB",
    skills: ["Node.js", "Express.js", "MySQL"],
  },
  {
    title: "DevOps & Security",
    skills: ["JWT", "REST APIs", "Git", "GitHub"],
  },
];

const SkillsSection = () => (
  <section id="skills" className="py-28 relative">
    <div className="absolute inset-0 dot-pattern opacity-20" />
    <div className="container mx-auto px-6 relative z-10">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-3xl md:text-5xl font-bold text-center mb-16"
      >
        Tech <span className="text-[#F59E0B]">Stack</span>
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {skillGroups.map((group, gi) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: gi * 0.15 }}
            className="glass-card p-8 hover-glow"
          >
            <h3 className="text-sm font-mono text-[#F59E0B] uppercase tracking-widest mb-6">
              {group.title}
            </h3>
            <div className="flex flex-wrap gap-3">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 rounded-lg bg-secondary text-secondary-foreground text-sm font-medium border border-glass-border hover:border-primary/30 hover:bg-primary/5 transition-all duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default SkillsSection;
