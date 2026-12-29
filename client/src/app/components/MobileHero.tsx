import { motion, type Variants } from "motion/react";
import { ArrowDown } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../../data/translations";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.14, delayChildren: 0.15 }
  }
};

const itemVariants: Variants = {
  hidden: { y: 18, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.65, ease: "easeOut" }
  }
};

export function MobileHero() {
  const { lang } = useLanguage();
  const t = translations[lang as keyof typeof translations].hero;

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-svh flex flex-col bg-background overflow-hidden px-6 md:px-16 pt-28 pb-7 md:pb-10">
      
      {/* 1. FONDO BLUEPRINT */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(34, 197, 94, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(34, 197, 94, 0.08) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
            maskImage:
              "radial-gradient(ellipse 85% 70% at 50% 38%, #000 35%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 70% at 50% 38%, #000 35%, transparent 100%)"
          }}
        />
        {/* Luz ambiental superior */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[340px] h-[340px] md:w-[520px] md:h-[520px] rounded-full bg-primary/10 blur-3xl" />

        {/* Cruces técnicas de referencia */}
        <span className="absolute top-24 right-6 md:right-16 font-mono text-xs text-primary/30 select-none">
          +
        </span>
        <span className="absolute bottom-28 left-6 md:left-16 font-mono text-xs text-primary/25 select-none">
          +
        </span>
      </div>

      {/* 2. BLOQUE PRINCIPAL CON MAYOR SEPARACIÓN VERTICAL */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex-1 flex flex-col justify-center w-full max-w-xl md:max-w-2xl mx-auto md:mx-0 text-left py-8"
      >
        {/* Cápsula de estado con miniatura */}
        <motion.div variants={itemVariants} className="mb-9 md:mb-11">
          <div className="inline-flex items-center gap-2.5 pl-1.5 pr-3.5 py-1.5 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-md">
            <img
              src="/heroMobile.png"
              alt="Nahuel Sánchez"
              className="w-7 h-7 rounded-full object-cover border border-white/15"
            />
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            <span className="font-mono text-[11px] sm:text-xs tracking-wide text-gray-300">
              {lang === "es"
                ? "Disponible · Misiones, AR"
                : "Available · Misiones, AR"}
            </span>
          </div>
        </motion.div>

        {/* Título */}
        <motion.h1
          variants={itemVariants}
          className="text-[2.4rem] sm:text-5xl md:text-7xl font-bold text-white mb-6 md:mb-8 tracking-tighter leading-[1.06]"
        >
          {t.titlePart1} {t.titlePart2}
          <br />
          <span className="text-primary">&amp; </span>
          {t.titlePart3}
        </motion.h1>

        {/* Bajada */}
        <motion.p
          variants={itemVariants}
          className="text-gray-400 text-sm sm:text-base md:text-lg mb-11 md:mb-12 max-w-md md:max-w-xl leading-relaxed"
        >
          {t.subtitle}
        </motion.p>

        {/* Botones de acción */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-2 gap-3.5 md:max-w-md"
        >
          <button
            onClick={() => scrollToSection("projects")}
            className="w-full py-3.5 px-4 bg-primary text-primary-foreground rounded-xl text-sm md:text-base font-bold shadow-[0_10px_25px_rgba(34,197,94,0.18)] active:scale-95 transition-transform"
          >
            {t.btnProjects}
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="w-full py-3.5 px-4 border border-white/15 bg-white/[0.02] text-white rounded-xl text-sm md:text-base font-semibold backdrop-blur-md active:scale-95 transition-transform"
          >
            {t.btnContact}
          </button>
        </motion.div>
      </motion.div>

      {/* 3. BARRA INFERIOR CON PULSO DE SEÑAL Y ACCESOS DIRECTOS */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.75, duration: 0.6 }}
        className="relative z-10 w-full max-w-xl md:max-w-2xl mx-auto md:mx-0 pt-4"
      >
        {/* Línea de traza con pulso viajero */}
        <div className="relative h-px w-full bg-white/10 overflow-hidden mb-5">
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "320%" }}
            transition={{
              duration: 3.2,
              repeat: Infinity,
              ease: "easeInOut",
              repeatDelay: 0.8
            }}
            className="absolute top-0 left-0 h-full w-1/3 bg-linear-to-r from-transparent via-primary to-transparent"
          />
        </div>

        {/* Fila inferior: redes + coordenadas + scroll */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/NahuySan"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex items-center gap-2 px-3 py-2 rounded-lg border border-white/10 bg-white/[0.02] text-gray-300 hover:text-primary hover:border-primary/40 transition-colors"
            >
              <FaGithub size={15} />
              <span className="font-mono text-[11px] tracking-wide">GitHub</span>
            </a>
            <a
              href="https://linkedin.com/in/nahuelsan/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex items-center gap-2 px-3 py-2 rounded-lg border border-white/10 bg-white/[0.02] text-gray-300 hover:text-primary hover:border-primary/40 transition-colors"
            >
              <FaLinkedin size={15} />
              <span className="font-mono text-[11px] tracking-wide">LinkedIn</span>
            </a>
          </div>

          <span className="hidden sm:inline-block font-mono text-[10px] tracking-widest text-white/25 uppercase">
            27°02&apos;S · 55°13&apos;W
          </span>

          <button
            onClick={() => scrollToSection("about")}
            aria-label="Scroll to About"
            className="w-9 h-9 rounded-lg border border-white/10 bg-white/[0.02] flex items-center justify-center text-white/50 hover:text-primary hover:border-primary/40 active:scale-95 transition-all"
          >
            <motion.div
              animate={{ y: [0, 3, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown size={16} />
            </motion.div>
          </button>
        </div>
      </motion.div>
    </section>
  );
}