import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: "finapp",
    title: "FinApp",
    category: "Application de gestion financière",
    description: "Développement d'une application financière complète. Architecture unifiée en React / Next.js encapsulée avec Capacitor (pour le mobile) et Electron (pour le bureau). Intégration d'un système de synchronisation en temps réel et offline-first via Firebase, et connexion aux APIs de paiement (M-Pesa API, Flutterwave).",
    tags: ["React", "Next.js", "Capacitor", "Electron", "Firebase", "M-Pesa"],
  },
  {
    id: "your-job",
    title: "Your Job",
    category: "Orientation professionnelle IA",
    description: "Architecture et développement d'une plateforme web d'orientation et de formation continue propulsée par l'intelligence artificielle. Intégration d'APIs d'IA pour l'évaluation automatisée des profils, conçue pour des concours internationaux de startups (ex: Orange Summer Challenge).",
    tags: ["Next.js", "TypeScript", "IA", "Firebase", "REST API"],
  },
  {
    id: "ecodata",
    title: "EcoData",
    category: "Traitement de données",
    description: "Application web de traitement de données optimisée en JavaScript pur, dédiée à la conversion de formats de fichiers et à la réduction de taille algorithmique rapide, avec un focus strict sur la confidentialité locale.",
    tags: ["JavaScript", "HTML5", "CSS3", "Algorithmes"],
  },
  {
    id: "inia",
    title: "INIA",
    category: "R&D · IA No-Code",
    description: "Prototypage d'un outil de création no-code guidé par l'IA. Interface de studio intuitive permettant la génération autonome de micro-applications web via des requêtes en langage naturel.",
    tags: ["TypeScript", "Node.js", "Google AI Studio", "No-Code"],
  }
];

export function Projets() {
  return (
    <section id="projets" className="py-24 relative z-10">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Projets Sélectionnés</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Une sélection de mes réalisations techniques les plus significatives, alliant performance, scalabilité et expérience utilisateur.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative rounded-2xl bg-card border border-white/5 p-8 flex flex-col h-full overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(99,102,241,0.2)] hover:border-primary/50"
              data-testid={`card-project-${project.id}`}
            >
              {/* Subtle overlay glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="relative z-10 flex flex-col h-full">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-xs font-mono text-accent mb-2 block">{project.category}</span>
                    <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">{project.title}</h3>
                  </div>
                  <div className="flex gap-2 text-muted-foreground">
                    <button className="hover:text-white transition-colors" data-testid={`btn-github-${project.id}`} aria-label="GitHub">
                      <Github size={20} />
                    </button>
                    <button className="hover:text-white transition-colors" data-testid={`btn-demo-${project.id}`} aria-label="Live Demo">
                      <ExternalLink size={20} />
                    </button>
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed mb-8 flex-grow">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-white/5">
                  {project.tags.map(tag => (
                    <Badge key={tag} variant="secondary" className="bg-secondary/50 hover:bg-secondary border-white/5 font-mono text-xs text-muted-foreground">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
