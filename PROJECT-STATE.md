\# CALDER SYSTEMS: PROJECT STATE



\## RULES (hamesha follow karo)

\- Jawab simple Roman Urdu mein. Website ka saara text English mein.

\- User beginner hai (Windows, CMD + Notepad). SIRF EK chhota step do, exactly batao kya click/type karna hai, phir reply ka intezar karo. User "dn" ya "ho gaya" likhta hai.

\- Code hamesha POORI FILE mein (Notepad: Ctrl+A, Delete, paste, Ctrl+S). Line-by-line edit kabhi nahi. Har file alag step mein.

\- Existing file badalne se pehle uska maujooda code maango, guess mat karo. Ek waqt mein sirf 1 file maango.

\- File dekhne ka tareeqa: CMD mein "cd /d C:\\calder-systems" phir "notepad src\\components\\home\\FileName.tsx", user Ctrl+A, Ctrl+C karke paste karega.

\- Step format: CMD commands, phir poora code, phir "ho gaya likh dein".

\- Look: FULL PROFESSIONAL 2026 international agency. Lambi baatein nahi, seedha kaam.



\## PROJECT

Next.js 15 (App Router, TypeScript, Tailwind v4, src dir), Prisma 6 + PostgreSQL (Neon), Nodemailer, Framer Motion, Zod 4, Vercel. Folder: C:\\calder-systems. Node v24.16.0.

Reference: https://techwaresoft.io/ (sirf structure, text/logos/numbers copy nahi).

Spec: Solo Founder \& CEO firm, kabhi "Partner/Co-founder" nahi. Koi stock photos, fake testimonials, fake numbers, chat bubbles, dark toggle nahi. Framer Motion ease \[0.22,1,0.36,1].



\## FILES

Home: src\\components\\home\\ . Shared: src\\components\\Reveal.tsx, SectionHeading.tsx, Navbar.tsx, Footer.tsx. Config: src\\config\\site.ts (siteConfig).

API: src\\app\\api\\ (admin/case-studies, admin/inquiries, contact, health). Lib: src\\lib\\ (admin-auth, db, mailer, validations/case-study, validations/inquiry).



\## THEME

Deep navy + light sections + blue accent. Fonts: Inter + JetBrains Mono (font-mono).

Tailwind tokens: alabaster #F7F9FC (page bg), limestone #EDF1F8, midnight #08101F (dark), pine #0E1A33, charcoal #0B1426 (heading), muted #5A6478, cream #E6ECF8, terracotta #2563EB (BLUE accent), terracotta-dark #1D4ED8, sage #0E9F8E (teal), taupe #DDE3EE (borders).

Tailwind v4 gradient: bg-linear-to-r / bg-linear-to-br.



\## DESIGN SYSTEM

\- globals.css helpers: .eyebrow, .container-grid, .hairline, .bg-grid, .bg-grid-dark, .text-gradient, .perspective, .card-glow (onMouseMove --mx/--my), .animate-float, .animate-marquee.

\- rounded-2xl cards, soft shadows, hover -translate-y, blue glow pill buttons (rounded-full bg-terracotta, arrow hover par aage), glass blur, blurred orbs (bg-terracotta/15 blur-\[140px] light, /30 dark), dark sections: bg-linear-to-b from-midnight via-\[#0A1530] to-midnight + bg-grid-dark, whileTap scale 0.97, gradient text (from-\[#60A5FA] to-\[#2DD4BF]), SVG line icons har card mein.

\- Card pattern: 3D tilt, mouse glow, "Quick view" modal (AnimatePresence, Escape band, backdrop blur, body scroll lock).

\- Server components mein "use client" nahi; interactivity ke liye alag chhoti client file (jaise WorkCard.tsx).



\## DONE (naye design mein)

globals.css, layout.tsx, Hero, ScopeEstimator, Navbar, Technology, Capabilities, CredibilityStrip, Outcomes, Industries, Process, WorkCard (client), SelectedWork (server, DB se 3 featured), EngagementModels.

Backend/config/API/Prisma/seed bana hua hai.



\## ABHI PURANE LOOK MEIN (ek ek karke)

1\. WhyCalder.tsx  <- AGLA

2\. FaqAccordion.tsx

3\. FinalCta.tsx

4\. Footer.tsx

5\. src/app/services/page.tsx



\## BAAKI PAGES (order mein)

/industries, /work (filter), /work/\[slug] (SVG architecture diagram), /process, /about, /contact (Zod form + Reference ID screen; abhi 404), /admin (ADMIN\_ACCESS\_KEY login), /privacy, /terms, README.md, .env (Neon DATABASE\_URL, ADMIN\_ACCESS\_KEY, SMTP), npx prisma db push, npx prisma db seed, npm run build, GitHub push, Vercel deploy.



\## USER NE PROMPT KE ILAWA JO BADLA (yahan likho)

\- (khali)

