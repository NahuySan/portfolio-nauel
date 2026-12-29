import { ExternalLink, FolderCode, Cpu } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { motion } from "motion/react";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../../data/translations";

type ProjectId = keyof typeof translations.es.projects.items;

interface ProjectItem {
  id: ProjectId;
  image: string;
  tags: string[];
  link?: string;
  github?: string;
  size: string;
  isHardware?: boolean;
}

export function Projects() {
  const { lang } = useLanguage();
  const t = translations[lang as keyof typeof translations].projects;

  const projectList: ProjectItem[] = [
    {
      id: "python",
      image: "/projects/mauri.png",
      tags: ["React", "TypeScript", "Python"],
      link: "https://dm-catalog.vercel.app/",
      github: "https://github.com/NahuySan/dm-catalog",
      size: "lg:col-span-3 lg:row-span-2 min-h-[280px]"
    },
    {
      id: "optiKnot",
      image: "/projects/optiknot.png",
      tags: ["Python", "OpenCV", "Arduino C++"],
      link: "#", // Si subís la demo web, pegá la URL acá; si no, dejalo en "#" para ocultarlo
      github: "https://github.com/NahuySan/optiknot", // Reemplazá por el repo real
      size: "lg:col-span-3 min-h-[240px]",
      isHardware: true
    },
    {
      id: "eagleView",
      image: "/projects/eagleview.png",
      tags: ["Python", "Wordpress", "WooCommerce"],
      link: "https://eagleview.com.ar",
      size: "lg:col-span-3 min-h-[240px]"
    },
    {
      id: "inBloom",
      image: "/projects/inbloom.png",
      tags: ["WordPress", "WooCommerce", "PHP"],
      link: "https://inbloomstore.com.ar",
      size: "lg:col-span-2 min-h-[240px]"
    },
    {
      id: "wappa",
      image: "/projects/wappa.png",
      tags: ["WordPress", "WooCommerce", "PHP"],
      link: "https://wapperia.com",
      size: "lg:col-span-2 min-h-[240px]"
    },
    {
      id: "corchazo",
      image: "/projects/corcho.png",
      tags: ["WordPress", "WooCommerce", "PHP"],
      link: "https://corchazo.com.ar",
      size: "lg:col-span-2 min-h-[240px]"
    }
  ];

  return (
    <section
      id="projects"
      // relative y z-index para que el solapamiento con Photography sea limpio
      className="relative z-10 py-24 bg-background text-foreground transition-colors duration-500"
    >
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <h2 className="text-4xl lg:text-6xl font-bold mb-6 tracking-tighter">
            {lang === "es" ? "Proyectos " : "Featured "}
            <span className="text-primary text-glow">
              {lang === "es" ? "Destacados" : "Projects"}
            </span>
          </h2>

          <p className="text-md lg:text-xl text-muted-foreground italic leading-relaxed">
            {lang === "es"
              ? "Aplicaciones web, scripts de automatización y prototipos en los que estuve trabajando."
              : "Web apps, automation scripts, and hardware prototypes I've built."}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-6 gap-6 max-w-7xl mx-auto">
          {projectList.map((project, index) => {
            const itemT = t.items[project.id];

            return (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                key={project.id}
                className={`${project.size} group relative bg-card border border-border/40 rounded-3xl overflow-hidden hover:border-primary/50 transition-all duration-500 shadow-xl hover:shadow-[0_0_30px_rgba(var(--primary),0.1)]`}
              >
                <div className="absolute inset-0 z-0">
                  <img
                    src={project.image}
                    alt={itemT.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-35 group-hover:opacity-50"
                  />
                  {/* Degradado más denso para asegurar contraste incluso sobre fondos claros */}
                  <div className="absolute inset-0 bg-linear-to-t from-background via-background/75 to-background/25" />
                </div>

                <div className="relative z-10 p-8 h-full flex flex-col justify-end">
                  <div className="mb-4 flex items-center gap-2">
                    {project.isHardware ? (
                      <Cpu className="text-primary shrink-0" size={20} />
                    ) : (
                      <FolderCode className="text-primary shrink-0" size={20} />
                    )}
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, tIndex) => (
                        <span
                          key={tIndex}
                          className="text-[10px] uppercase tracking-widest font-bold text-primary/90"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                    {itemT.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                    {itemT.description}
                  </p>

                  <div className="flex gap-5">
                    {project.link && project.link !== "#" && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-xs font-bold hover:text-primary transition-colors"
                      >
                        <ExternalLink size={14} /> {t.explore}
                      </a>
                    )}
                    {project.github && project.github !== "#" && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-xs font-bold hover:text-primary transition-colors"
                      >
                        <FaGithub size={14} /> {t.repo}
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* --- FIX DE COSTURAS --- */}
      <div className="absolute -bottom-[1px] left-0 w-full h-[2px] bg-background pointer-events-none" />
    </section>
  );
}