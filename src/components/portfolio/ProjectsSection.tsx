import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Taatshri.com",
    description: "Live legal firm solution with custom CMS, dynamic content management, and client-facing interface.",
    tech: ["Html", "Css", "Bootstrap", "Js", "PHP"],
    image: "/images/1.png",
    liveLink: "https://taatshri.com",
    githubLink: "#",
  },
  {
    id: 2,
    title: "SWEWS AI Job Portal",
    description: "Secure recruitment platform with AI-powered candidate filtering using Gemini AI and JWT auth.",
    tech: ["React", "Node.js", "Express", "Gemini AI"],
    image: "/images/2.png",
    liveLink: "https://swewswebsite.netlify.app/",
    githubLink: "https://github.com/Payal966-coder/swews_website_ai.git",
  },
  {
    id: 4,
    title: "Pixora Gallery",
    description: "Pinterest-style photo gallery with masonry layout powered by the Pexels API.",
    tech: ["React", "Axios", "Pexels API"],
    image: "/images/4.png",
    liveLink: "https://gallery-kappa-brown.vercel.app/",
    githubLink: "https://github.com/Payal966-coder/Pixora.git",
  },
  {
    id: 5,
    title: "TaskFlow Dashboard",
    description: "CRUD task manager with localStorage persistence and priority tagging.",
    tech: ["JS ES6+", "LocalStorage", "Tailwind"],
    image: "/images/5.png",
    liveLink: "https://apptaskflownotes.netlify.app/",
    githubLink: "https://github.com/Payal966-coder/TaskFlow.git",
  },
  {
    id: 3,
    title: "Pro Paint Studio",
    description: "Advanced drawing utility built with HTML5 Canvas and React Hooks with image export.",
    tech: ["HTML5 Canvas", "Tailwind", "React"],
    image: "/images/3.png",
    liveLink: "https://toolpaint.netlify.app/",
    githubLink: "https://github.com/Payal966-coder/Paint_Tool.git",
  },
  {
    id: 6,
    title: "ChronoMatch Game",
    description: "Memory match game with complex state logic and animated UI transitions.",
    tech: ["Html5", "Css3", "Js", "Framer Motion"],
    image: "/images/6.png",
    liveLink: "https://gamechronomatch.netlify.app/",
    githubLink: "https://github.com/Payal966-coder/ChronoMatch_game.git",
  },
];

const ProjectsSection = () => (
  <section id="projects" className="py-24 relative bg-[#030712]">
    <div className="container mx-auto px-6">
      
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
          Featured <span className="text-[#F59E0B] drop-shadow-[0_0_15px_rgba(245,158,11,0.4)]">Projects</span>
        </h2>
        <div className="h-1.5 w-24 bg-gradient-to-r from-transparent via-[#F59E0B] to-transparent mx-auto mt-4 rounded-full"></div>
      </motion.div>

      {/* Grid Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {projects.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="group relative flex flex-col h-[480px] rounded-3xl overflow-hidden border border-white/5 bg-[#0f172a]/50 backdrop-blur-sm hover:border-[#F59E0B]/40 transition-all duration-500 shadow-2xl"
          >
            
            {/* 1. PROJECT IMAGE AREA (Clean & Top-focused) */}
            <div className="relative h-[60%] overflow-hidden bg-slate-900">
              <div
                className="absolute inset-0 bg-cover bg-top transition-transform duration-1000 group-hover:scale-110"
                style={{ backgroundImage: `url(${project.image})` }}
              />
              {/* Overlay for depth */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent opacity-80" />
            </div>

            {/* 2. WRITTEN CONTENT AREA (Bottom focused) */}
            <div className="relative h-[40%] p-6 flex flex-col justify-between bg-[#0f172a]">
              
              <div>
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-white group-hover:text-[#F59E0B] transition-colors duration-300">
                    {project.title}
                  </h3>
                  <div className="flex gap-4">
                    <a 
                      href={project.githubLink} 
                      className="text-gray-400 hover:text-[#F59E0B] transform hover:scale-110 transition-all"
                      title="Source Code"
                      target="blank"
                    >
                      <Github size={20} />
                    </a>
                    <a 
                      href={project.liveLink} 
                      className="text-gray-400 hover:text-[#F59E0B] transform hover:scale-110 transition-all"
                      title="Live Demo"
                      target="blank"
                    >
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>
                
                <p className="text-sm text-gray-400 line-clamp-2 leading-relaxed font-medium">
                  {project.description}
                </p>
              </div>

              {/* Golden Tech Tags */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-[10px] font-bold uppercase tracking-widest text-[#F59E0B] border border-[#F59E0B]/20 px-2.5 py-1 rounded-md bg-[#F59E0B]/5 backdrop-blur-md"
                  >
                    {t}
                  </span>
                ))}
              </div>

            </div>

            {/* Subtle Hover Glow Line at bottom */}
            <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#F59E0B] group-hover:w-full transition-all duration-700"></div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;