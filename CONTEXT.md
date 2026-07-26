# Portfolio Website — Project Context & Brief

> Instructions for whoever builds this (AI agent or human): read this entire file first.
> Do NOT start writing code. Go to the "Questions to Ask" section at the bottom
> and ask the user each question, one group at a time, and wait for real answers
> before scaffolding the project.

---

## 1. What This Project Is

A personal portfolio website, inspired by a Framer template called **Villo**
(reference: villo.framer.website), but rebuilt as hand-coded React instead of
using Framer's no-code builder — and with a different structure/behavior than
the original in several key ways described below.

---

## 2. The Inspiration Site — What's Being Kept vs Changed

The reference site (Villo) has this structure: a left **sidebar** with nav links
(Home, About, Projects, Experience, Education, Writing, Contact), a hero section
with a large name/title and short bio, an About section with a paragraph plus
animated skill-percentage bars, a Projects section, an Experience/Education
timeline, a Writing/blog list, a horizontally-scrolling skills marquee, and a
Contact form. It has smooth entrance animations throughout and a light/dark
toggle.

**Keep (things that are genuinely good and should carry over):**
- The overall animation feel: smooth fade/slide-in entrance animations as you scroll
- Hero section layout: big name/title + short bio underneath
- About section: paragraph + animated tech-stack progress bars
- The skills marquee (auto-scrolling logo/skill carousel)
- Light/dark mode toggle
- Monochrome color palette (black/white/muted, one accent color)

**Change (explicitly different from the reference):**
- **Navbar instead of sidebar.** Top navbar, not a left-side vertical menu.
- **Smooth-scroll on click.** Clicking a navbar item scrolls smoothly to that
  section on the same page (this is a single-page-app with anchor sections,
  not separate pages per nav item like the reference site does).
- **Projects are clickable → real separate URL.** Unlike a modal or same-page
  expand, clicking a project card navigates to its own route
  (e.g. `/projects/project-name`) showing full details, GitHub link, and live
  deployed link, plus a "back" link.
- **No Experience section.** Cut entirely.
- **No Writing/Blog section.** Cut entirely.
- **"Contact" renamed to "Connect."** No contact form. Instead: GitHub link,
  email, and social links, shown as clean icon buttons.
- **No "Remix" button.** The reference site's Remix button (which lets other
  people clone the Framer template) doesn't apply here — replace that button's
  role with a link that jumps to the Projects section instead.

---

## 3. Tech Stack — What & Why

| Tool | What it does | Why it's used here |
|---|---|---|
| **React** | JavaScript library for building UI out of reusable components | Industry standard, huge ecosystem, works great with everything below |
| **Vite** | Build tool/dev server for React | Much faster than older tools (like Create React App), instant reload while building |
| **React Router** | Handles page navigation/URLs inside a React app | This is what makes `/projects/project-name` a real URL with its own page, instead of a popup |
| **Framer Motion** | Animation library for React (see section 4 below) | This is the actual engine behind all the "moving" feel — fades, slides, staggered reveals, page transitions |
| **Tailwind CSS** | Utility-based CSS framework | Fast to style with, easy to keep the monochrome design consistent, handles dark mode switching cleanly |

**Note on naming confusion:** Framer Motion (the animation library) is made
by the same company as Framer (the no-code website builder), but they're
different tools. This project uses Framer Motion as a *code library* — nothing
here touches the drag-and-drop Framer builder itself.

---

## 4. Framer Motion — What It Actually Does

Framer Motion is the library responsible for basically every animation this
site needs:

- **`whileInView`** — tells an element to animate (fade in, slide up, etc.)
  the moment it scrolls into the viewport. This is what makes sections "reveal"
  as you scroll instead of just appearing.
- **`staggerChildren`** — when a section has multiple elements (like several
  project cards, or several lines of hero text), this makes them animate in
  one after another with a small delay, instead of all at once. This is what
  gives that polished, cascading feel.
- **`AnimatePresence`** — handles animations when things are added/removed
  from the page, including smooth transitions when navigating between routes
  (e.g. fading between the Projects section and a project's detail page).
- **`whileHover` / `whileTap`** — hover and click micro-interactions on
  buttons, project cards, nav links.
- **`layout`** — automatically animates layout changes (like a card resizing)
  smoothly instead of snapping.

All of the "moving website" feel from the Instagram reels comes down to
combinations of the above, applied consistently across a site.

---

## 5. Functional Requirements Recap

- Fixed top navbar (not sidebar), smooth-scroll on click, active-link highlight
  based on scroll position (scroll-spy)
- Light/dark toggle in navbar, persisted with React state
- Hero: name/title + short bio, staggered entrance animation, scroll indicator
- About: paragraph + animated skill/tech percentage bars
- Projects: animated cards, click → real route `/projects/:slug` with full
  description, tech tags, GitHub link, live link, back link
- Skills marquee: auto-scrolling infinite carousel
- Connect section: GitHub, email, socials as icon buttons — no form
- No Experience section, no Writing section, no Remix button
- Fully responsive, monochrome palette with one accent color
- Runs locally via Vite, ready to deploy to Vercel (free tier)

---

## 6. GitHub Repo Auto-Extraction

For each project, the user will provide a GitHub repo link. Before asking the
user to manually type out the project's description and tech stack, try
opening/cloning the repo and reading its README first. Pull out: a short
description, the tech stack/languages used, and any setup notes worth
mentioning. Show the user what you extracted and let them correct or approve
it rather than assuming it's final — READMEs are sometimes outdated or thin,
so confirm before locking it in.

## 7. Download Resume Button

Add a "Download Resume" button in the navbar or hero section. It should link
to a static PDF file served from the project (e.g. `/public/resume.pdf`) using
a plain `<a href="/resume.pdf" download>` — no backend needed. Important: you
cannot generate the user's actual resume content — ask the user to supply
their resume PDF and place it in `/public/resume.pdf`. If they don't have one
ready yet, create a placeholder empty PDF at that path so the button doesn't
break, and remind the user to replace it before deploying.

## 8. Suggested Enhancements (ask the user which of these they want)

These aren't required, but commonly make a portfolio feel more finished.
Ask the user which ones (if any) they'd like included:

- **Page loader/preloader**: a brief animated intro (like a name typing in or
  a fade transition) before the hero section appears on first load
- **Custom cursor**: a small dot/ring that follows the mouse and reacts on
  hover over links/buttons (common in the "agency site" aesthetic)
- **Reduced-motion support**: respect the user's OS "reduce motion"
  accessibility setting and tone down animations automatically — good practice,
  costs little
- **SEO/meta tags + favicon + Open Graph image**: so the site looks good when
  shared as a link (e.g. on LinkedIn/Twitter) and shows up properly in search
- **404 page**: styled to match the rest of the site instead of a blank error
- **Project tech-tag filtering**: if there end up being more than ~4 projects,
  let users filter the grid by tech/category
- **Footer**: small footer with copyright + quick links, currently not
  specified above

## 9. Questions to Ask the User Before Building

**Agent: ask these in a few small batches and wait for answers. Do not
scaffold the project until you have real answers (placeholders are fine
only if the user explicitly says to use them).**

**Hero section:**
1. Your name and title (e.g. "AHMED KHAN — Frontend Developer")
2. A 1–2 line summary/bio for under your name

**About section:**
3. A longer paragraph (or two) about your background
4. Your tech stack as a list with rough proficiency percentages
   (e.g. "React 90%, Tailwind 85%, Figma 70%")

**Projects (repeat for each of 2–3 projects):**
5. Project title
6. Short description (for the card, 1 sentence)
7. Longer description (for its detail page, a paragraph)
8. Tech used (list)
9. GitHub repo link
10. Live deployed link (if any — otherwise say "none yet")

**Skills marquee:**
11. List of tools/skills to show in the scrolling carousel
    (e.g. Figma, Photoshop, Framer, Illustrator, VS Code, etc.)

**Connect section:**
12. GitHub profile URL
13. Email address
14. Any other socials (LinkedIn, Twitter/X, Instagram, etc.) with their URLs

**Design:**
15. Preferred accent color (one color, everything else stays black/white/gray)
    — or say "your call" and pick something clean

**Extras:**
16. Do you have your resume PDF ready to drop in, or should I use a placeholder
    for now?
17. Which of the suggested enhancements in section 8 (if any) do you want
    included?
