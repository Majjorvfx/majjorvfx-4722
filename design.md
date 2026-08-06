# MAJJOR — Creative Motion Studio · Design

Portfólio profissional (web) para MAJJOR — estúdio de edição de vídeo, motion design e VFX.
Visual: dark, cinematográfico, premium, minimalista com acento roxo elétrico. Bilíngue PT/EN.
Objetivo: impressionar clientes e converter em contato (WhatsApp / email / Instagram).

## Brand & Colors (web — styles.css)

Dark-first, sempre modo escuro.

| Token | Valor | Uso |
|-------|-------|-----|
| background | #050505 | Fundo principal (quase preto) |
| surface | #0E0E10 | Cards, superfícies |
| surface-2 | #161619 | Cards elevados / hover |
| foreground | #F5F5F5 | Texto principal |
| muted | #8A8A92 | Texto secundário |
| accent | #7C34ED | Roxo elétrico — CTAs, destaques, glow |
| accent-soft | #A46BF5 | Gradiente / hover do accent |
| border | rgba(255,255,255,0.08) | Linhas finas |

Glow do accent usado com moderação em CTAs e hover de cards.

## Typography

- **Display + Body**: General Sans (self-hosted em `public/fonts/`), variable.
- Headings: peso 600–700, tracking apertado (-0.03em), UPPERCASE nos títulos de seção.
- Body: peso 400–500, line-height generoso (1.6), cor muted.
- Números/labels: Semibold, tracking largo para eyebrows.

## Pages & Sections

Single page (`packages/web/src/web/pages/index.tsx`) com âncoras:
- **Nav** fixa — logo MAJJOR, links Work / Studio / Services / Contact, toggle PT/EN.
- **Hero** — headline "CREATIVE MOTION STUDIO", subheadline, CTAs, fundo motion + reel loop.
- **Showreel/Marquee** — faixa rolando com serviços/tags.
- **Work** — grid de projetos (BETFUSION, Clipe Musical - Cotes, Reels & Shorts, VFX / After / Motions), hover com zoom + glow.
- **Services** — Edição de vídeo, Motion Design, VFX, Color Grading, Reels & Shorts.
- **Studio/About** — sobre o MAJJOR + stats.
- **Contact** — WhatsApp (+55 82 9981-7418), email (majjorvfx@gmail.com), Instagram (@majjorvfx).
- **Footer**.

## Motion

- Reveal on scroll com stagger (motion / framer). Load do hero orquestrado.
- Marquee infinito. Hover em cards: scale + glow do accent. Cursor/parallax sutil.
- Sem exageros — elegância cinematográfica.

## i18n

Dicionário PT/EN simples num contexto React (LanguageProvider). Toggle no nav. Default PT.
