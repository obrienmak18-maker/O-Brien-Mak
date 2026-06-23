import { motion } from "framer-motion";
import { BookOpen, Shield, Cpu, RefreshCw, Smartphone, Award } from "lucide-react";

const parcoursItems = [
  {
    icon: BookOpen,
    title: "Maîtrise autonome des standards",
    description: "Apprentissage autodidacte et maîtrise approfondie des derniers standards du web (HTML5, CSS3, ES6+, TypeScript, React, Next.js)."
  },
  {
    icon: Shield,
    title: "Sécurité & Architectures",
    description: "Conception d'architectures scalables avec un focus particulier sur la sécurité des données et les performances."
  },
  {
    icon: Cpu,
    title: "Intégration d'Intelligence Artificielle",
    description: "Implémentation et intégration de modèles d'IA via Google AI Studio et d'autres APIs spécialisées."
  },
  {
    icon: RefreshCw,
    title: "Veille technologique",
    description: "Apprentissage continu et adaptation rapide aux nouvelles technologies émergentes de l'écosystème."
  },
  {
    icon: Smartphone,
    title: "Développement Multi-plateformes",
    description: "Création d'applications fluides du Web vers le Mobile (via Capacitor) et le Desktop (via Electron)."
  },
  {
    icon: Award,
    title: "Concours & Hackathons",
    description: "Participation à des concours internationaux de startups (ex: Orange Summer Challenge) pour valider et confronter mes solutions."
  }
];

export function Parcours() {
  return (
    <section id="parcours" className="py-24 bg-background/50 relative">
      {/* Decorative blurred background */}
      <div className="absolute left-0 top-1/2 w-64 h-64 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Apprentissage Autodidacte & R&D</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Un parcours atypique guidé par la passion, la curiosité et la rigueur technique.
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-accent/50 to-transparent -translate-x-1/2" />

          <div className="space-y-12">
            {parcoursItems.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex items-center justify-between md:justify-normal ${
                    isEven ? "md:flex-row-reverse" : "md:flex-row"
                  }`}
                >
                  {/* Empty space for alternating layout on desktop */}
                  <div className="hidden md:block w-[calc(50%-2rem)]" />

                  {/* Icon dot */}
                  <div className="absolute left-8 md:left-1/2 w-12 h-12 rounded-full bg-card border-2 border-primary/50 flex items-center justify-center -translate-x-1/2 shadow-[0_0_15px_rgba(99,102,241,0.5)] z-10 text-accent">
                    <item.icon size={20} />
                  </div>

                  {/* Content card */}
                  <div className="w-[calc(100%-5rem)] ml-20 md:ml-0 md:w-[calc(50%-2rem)]">
                    <div className={`p-6 rounded-2xl bg-card border border-white/5 hover:border-primary/30 transition-colors ${
                      isEven ? "md:text-right" : "md:text-left"
                    }`}>
                      <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                      <p className="text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
