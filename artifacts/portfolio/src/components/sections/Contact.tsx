import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Mail, Phone, Github, Linkedin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const formSchema = z.object({
  name: z.string().min(2, { message: "Le nom doit contenir au moins 2 caractères." }),
  email: z.string().email({ message: "L'adresse email n'est pas valide." }),
  message: z.string().min(10, { message: "Le message doit contenir au moins 10 caractères." }),
});

export function Contact() {
  const { toast } = useToast();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    toast({
      title: "Message envoyé",
      description: "Merci de m'avoir contacté, je vous répondrai dans les plus brefs délais.",
    });
    form.reset();
  }

  return (
    <section id="contact" className="py-24 relative z-10 overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Me Contacter</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Un projet en tête ? Une opportunité ? N'hésitez pas à m'envoyer un message.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-card p-8 rounded-2xl border border-white/5"
          >
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-muted-foreground">Nom complet</FormLabel>
                      <FormControl>
                        <Input placeholder="John Doe" {...field} className="bg-background border-white/10 focus-visible:ring-primary" data-testid="input-name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-muted-foreground">Email</FormLabel>
                      <FormControl>
                        <Input placeholder="john@example.com" type="email" {...field} className="bg-background border-white/10 focus-visible:ring-primary" data-testid="input-email" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-muted-foreground">Message</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Bonjour, je vous contacte pour..." 
                          className="min-h-[150px] bg-background border-white/10 focus-visible:ring-primary resize-y" 
                          {...field} 
                          data-testid="textarea-message"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl shadow-[0_0_15px_rgba(99,102,241,0.3)] transition-all h-12" data-testid="button-submit">
                  Envoyer le message <Send className="ml-2" size={16} />
                </Button>
              </form>
            </Form>
          </motion.div>

          {/* Contact Info & Languages */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col gap-10"
          >
            <div>
              <h3 className="text-xl font-bold text-white mb-6">Informations de contact</h3>
              <div className="space-y-6">
                <a href="mailto:obrienmak18@gmail.com" className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors group" data-testid="link-email">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/5 group-hover:border-primary/30">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white/50">Email</p>
                    <p className="text-lg">obrienmak18@gmail.com</p>
                  </div>
                </a>

                <a href="tel:+243893677554" className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors group" data-testid="link-phone">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/5 group-hover:border-primary/30">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white/50">Téléphone</p>
                    <p className="text-lg">+243 893 677 554</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="pt-8 border-t border-white/10">
              <h3 className="text-xl font-bold text-white mb-6">Réseaux Sociaux</h3>
              <div className="flex gap-4">
                <a href="https://github.com/obrienmak" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/5 hover:border-primary/50 hover:bg-primary/10 text-muted-foreground hover:text-white transition-all shadow-sm" aria-label="GitHub" data-testid="link-github">
                  <Github size={20} />
                </a>
                <a href="#" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/5 hover:border-accent/50 hover:bg-accent/10 text-muted-foreground hover:text-white transition-all shadow-sm" aria-label="LinkedIn" data-testid="link-linkedin">
                  <Linkedin size={20} />
                </a>
              </div>
            </div>

            <div className="pt-8 border-t border-white/10">
              <h3 className="text-xl font-bold text-white mb-6">Langues</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-muted-foreground">
                  <span className="text-xl" role="img" aria-label="Français">🇫🇷</span> 
                  <span><strong className="text-white font-medium">Français</strong> — Langue de travail</span>
                </li>
                <li className="flex items-center gap-3 text-muted-foreground">
                  <span className="text-xl" role="img" aria-label="Anglais">🇬🇧</span> 
                  <span><strong className="text-white font-medium">Anglais</strong> — Technique / Professionnel</span>
                </li>
                <li className="flex items-center gap-3 text-muted-foreground">
                  <span className="text-xl" role="img" aria-label="Swahili">🇨🇩</span> 
                  <span><strong className="text-white font-medium">Swahili</strong> — Maternelle</span>
                </li>
              </ul>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
