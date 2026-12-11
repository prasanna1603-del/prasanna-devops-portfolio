PRD — Muthu M Prasanna: 3D DevOps & AWS Cloud Engineer Portfolio
Original Problem Statement
Build a world-class, futuristic, highly interactive 3D portfolio website for a DevOps Engineer & AWS Cloud Engineer (Muthu M Prasanna, Chennai, India) that looks like a premium technology product website — a "DevOps Command Center" — with exact personal data, 11 sections, interactive 3D hero, CI/CD pipeline visualization, AWS architecture diagram, functional contact form, resume download, and full responsiveness. No invented experience, certifications, metrics, or repo links.

User Decisions (ask_human)
Contact form: "tell me" → chose Emergent-managed email (Resend) by default (my recommendation, no objection)
Resume: user uploaded actual PDF (served via public asset URL)
GitHub: user shared https://github.com/prasanna1603-del (used for project + profile links)
Architecture
Frontend: React 19 (CRA/craco) + Tailwind 3 + framer-motion 11 + lenis (momentum scroll) + Three.js 0.187 via @react-three/fiber 9 + drei 10 + react-icons (Si logos) + lucide-react + sonner toasts + react-router-dom 7
Backend: FastAPI + Motor (MongoDB). POST /api/contact: pydantic validation, per-IP rate limit (5/min), stores in contact_messages, sends email via Emergent managed email proxy (playbook-compliant: guardrail gate, fixed server-side subject/template, reply-to sender)
Design system: /app/design_guidelines.json — Syne (display) + Plus Jakarta Sans (body) + JetBrains Mono (mono); palette #050816/#0B1120/#111827/#00D4FF/#8B5CF6/#00FFA3; glassmorphism, gradient borders, custom cursor, boot loader, editorial marquee
3D: lazy-loaded R3F hero scene (wireframe cloud core, orbiting docker containers, k8s wheels, server racks with blinking lights, data-stream packets, starfield, mouse-parallax camera)
Content integrity: only brief-provided facts; stats cards = 13 Months / 2 Roles / 1 Major Project / M.Sc. / DevOps & AWS Cloud; single project (Robot Shop) with 5 exact contributions; 1 certification (Greens Technology, 2026), no fake IDs
Pages / Sections (implemented 2026-12-11)
Loader (boot sequence) → Navbar (glass on scroll, active pill, animated mobile menu) → Hero (masked line-by-line reveal, 3D scene, 2 CTAs, scroll indicator) → Editorial marquee → About (bio + 3D avatar hologram + 5 stat cards) → Skills (5 tabbed categories, authentic logos) → Experience (glow timeline, expandable cards, exact responsibilities) → Projects (Robot Shop feature card, animated GitHub→Jenkins→Docker→EC2 flow, details modal, GitHub button) → AWS Cloud Architecture (interactive SVG diagram, VPC boundary, animated connections, inspect panel) → DevOps Workflow (7-stage pipeline, traveling data packet, click-to-explain terminal) → Education (2 cards) + Certification card → AI & Generative AI (4 tools + 4 concepts, floating cards) → Contact (info cards + validated form → /api/contact, sonner feedback) → Footer → Scroll-to-top, custom cursor, particle background, 404 terminal page.

Verified (2026-12-11)
curl: /api/ 200; /api/contact valid → success + stored; invalid → 422; rate limit present
E2E UI submit → message persisted in MongoDB ✓
Screenshots: desktop 1440 hero/sections, mobile 390 (overflow fixed 390=390), project modal, workflow stage click, 404 page — no console errors (only three.js deprecation warnings)
Resume PDF: public URL 200 application/pdf, wired to Download Resume buttons
Known Issues / Backlog
P0: Email delivery returns 401 "invalid X-Email-Key" — no EMERGENT_EMAIL_KEY provisioned in pod; user must enable Emergent Email integration (Integrations panel); code is playbook-complete and will send once a valid key exists. Messages are stored in DB meanwhile.
P1: Robot Shop repo button uses GitHub profile URL — swap to real repo URL when pushed
P1: Replace generated 3D avatar with real photo if user wants
P2: Interactive terminal easter egg, project screenshots, blog/now page