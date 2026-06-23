import { motion } from "framer-motion";
import { 
  SiReact, SiNextdotjs, SiJavascript, SiTypescript, 
  SiHtml5, SiCss, SiTailwindcss, SiPython, 
  SiNodedotjs, SiFirebase, SiCapacitor, SiElectron, 
  SiGit, SiGithub, SiLinux 
} from "react-icons/si";
import { Network, Terminal } from "lucide-react";

const skills = [
  {
    category: "Frontend",
    items: [
      { name: "React.js", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
      { name: "JavaScript ES6+", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: SiCss, color: "#1572B6" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
    ]
  },
  {
    category: "Backend & Cloud",
    items: [
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
      { name: "Firebase", icon: SiFirebase, color: "#FFCA28" },
      { name: "REST APIs", icon: Network, color: "#9ca3af" },
    ]
  },
  {
    category: "Multiplateforme & Outils",
    items: [
      { name: "Capacitor", icon: SiCapacitor, color: "#119EFF" },
      { name: "Electron", icon: SiElectron, color: "#47848F" },
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#181717" },
      { name: "Linux", icon: SiLinux, color: "#FCC624" },
      { name: "Cursor IDE", icon: Terminal, color: "#ffffff" },
    ]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

export function Competences() {
  return (
    <section id="competences" className="py-24 bg-background/50 relative">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Compétences</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Un arsenal technologique complet pour construire des solutions de bout en bout, du web au mobile en passant par le bureau.
          </p>
        </motion.div>

        <div className="flex flex-col gap-12">
          {skills.map((category, idx) => (
            <motion.div 
              key={category.category}
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
            >
              <h3 className="text-xl font-semibold mb-6 border-b border-white/10 pb-2 inline-block">{category.category}</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {category.items.map((skill) => (
                  <motion.div
                    key={skill.name}
                    variants={itemVariants}
                    className="flex flex-col items-center justify-center p-6 rounded-2xl bg-card border border-white/5 hover:border-primary/50 hover:bg-card/80 transition-all duration-300 group hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(99,102,241,0.15)]"
                    data-testid={`skill-${skill.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <skill.icon 
                      className="text-4xl mb-4 transition-transform duration-300 group-hover:scale-110" 
                      style={{ color: skill.color }} 
                    />
                    <span className="text-sm font-medium text-center text-card-foreground group-hover:text-white transition-colors">{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
