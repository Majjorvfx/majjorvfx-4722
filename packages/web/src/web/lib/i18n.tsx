import { createContext, useContext, useState, type ReactNode } from "react";

export type Lang = "pt" | "en";

type Dict = Record<string, { pt: string; en: string }>;

export const t: Dict = {
  "nav.work": { pt: "Trabalhos", en: "Work" },
  "nav.studio": { pt: "Estúdio", en: "Studio" },
  "nav.services": { pt: "Serviços", en: "Services" },
  "nav.contact": { pt: "Contato", en: "Contact" },
  "nav.cta": { pt: "Iniciar projeto", en: "Start a project" },

  "hero.eyebrow": { pt: "Creative Motion Studio", en: "Creative Motion Studio" },
  "hero.title1": { pt: "EDIÇÃO,", en: "EDITING," },
  "hero.title2": { pt: "MOTION & VFX", en: "MOTION & VFX" },
  "hero.title3": { pt: "QUE PRENDEM O OLHAR.", en: "THAT HOLD ATTENTION." },
  "hero.sub": {
    pt: "Transformo ideias em vídeos com ritmo, impacto e acabamento de cinema. Edição, montagem, motion design e efeitos visuais para marcas e criadores.",
    en: "I turn ideas into videos with rhythm, impact and cinematic finish. Editing, motion design and visual effects for brands and creators.",
  },
  "hero.cta1": { pt: "Ver trabalhos", en: "View work" },
  "hero.cta2": { pt: "Falar no WhatsApp", en: "Chat on WhatsApp" },
  "hero.scroll": { pt: "Role para explorar", en: "Scroll to explore" },

  "reels.eyebrow": { pt: "Em movimento", en: "In motion" },
  "reels.title": { pt: "Prévia dos trabalhos", en: "Work preview" },
  "reels.sub": {
    pt: "Alguns dos meus favoritos rodando ao vivo. Passe o mouse para pausar.",
    en: "Some of my favorites playing live. Hover to pause.",
  },

  "work.eyebrow": { pt: "Portfólio selecionado", en: "Selected work" },
  "work.title": { pt: "Trabalhos", en: "Work" },
  "work.sub": {
    pt: "Uma seleção de projetos em edição, motion e VFX.",
    en: "A selection of editing, motion and VFX projects.",
  },

  "services.eyebrow": { pt: "O que eu faço", en: "What I do" },
  "services.title": { pt: "Serviços", en: "Services" },
  "services.sub": {
    pt: "Do corte bruto à entrega final, cuido de cada frame.",
    en: "From raw cut to final delivery, I handle every frame.",
  },

  "studio.eyebrow": { pt: "O estúdio", en: "The studio" },
  "studio.title": { pt: "Sobre a MAJJOR", en: "About MAJJOR" },
  "studio.body": {
    pt: "MAJJOR é um estúdio criativo focado em movimento. Junto direção, edição e efeitos visuais para criar peças que não passam despercebidas — sejam campanhas de marca, clipes musicais ou conteúdo para redes sociais. Foco em ritmo, storytelling e acabamento premium em cada projeto.",
    en: "MAJJOR is a creative studio focused on motion. I blend direction, editing and visual effects to craft pieces that don't go unnoticed — brand campaigns, music videos or social content. Obsessed with rhythm, storytelling and premium finish on every project.",
  },
  "studio.stat1": { pt: "Projetos entregues", en: "Projects delivered" },
  "studio.stat2": { pt: "Anos de experiência", en: "Years of experience" },
  "studio.stat3": { pt: "Views geradas", en: "Views generated" },

  "contact.eyebrow": { pt: "Vamos criar", en: "Let's create" },
  "contact.title": { pt: "Tem um projeto em mente?", en: "Got a project in mind?" },
  "contact.sub": {
    pt: "Me chama e a gente transforma sua ideia em movimento.",
    en: "Reach out and let's turn your idea into motion.",
  },
  "contact.whatsapp": { pt: "Chamar no WhatsApp", en: "Message on WhatsApp" },
  "contact.email": { pt: "Enviar e-mail", en: "Send an email" },
  "contact.instagram": { pt: "Seguir no Instagram", en: "Follow on Instagram" },

  "footer.rights": { pt: "Todos os direitos reservados.", en: "All rights reserved." },
  "footer.tagline": { pt: "Creative Motion Studio", en: "Creative Motion Studio" },
};

type Ctx = { lang: Lang; setLang: (l: Lang) => void; tr: (k: string) => string };
const LangContext = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("pt");
  const tr = (k: string) => t[k]?.[lang] ?? k;
  return <LangContext.Provider value={{ lang, setLang, tr }}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
}
