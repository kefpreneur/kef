# Kefpreneur — Portfolio & Consulting Website

**Technical Explainer | AI • Automation • Workflows**

Built for **GitHub Pages** as a fast, zero-build static multi-page site anchored around the `#dde9f1` brand palette.

## Site Structure

- `index.html` — Main landing page (Hero, Trusted By 12 AI & SaaS logos, About + Loom Intro Video, Services across 4 categories + Commercial Terms & Refund Policy, How I Work, Case Studies, Ongoing Projects, Tech Stack, Testimonials, Top-10 FAQ, Conversion CTA)
- `contact/index.html` — Dedicated Contact & Project Enquiry page powered by **Formspree Vanilla JS (Ajax)** (`https://formspree.io/f/mkjbypza`)
- `faq/index.html` — Complete 28-question FAQ directory organized into 4 filterable categories
- `case-studies/index.html` — Dedicated Case Studies library with 8-section Consulting Engagement dossiers for all 8 Independent Projects
- `privacy/index.html` — Complete Privacy Policy covering data collection, Formspree processing, retention, and user rights
- `css/styles.css` — Design system & responsive styles
- `js/case-studies-data.js` — Structured content for all 8 Independent Project case studies
- `js/main.js` — Shared interactions, Loom video embed loader, filters, accordions, dossier modal, and form validation
- `assets/favicon.png` & `assets/logos/` — Site favicon and all 12 AI & SaaS brand logos

## Pre-Launch Update Checklist

1. **Add Your Loom Intro Video**:
   - Open `index.html` and paste your Loom share/embed URL into `data-loom-url=""` on `.loom-frame` (or set `LOOM_EMBED_URL` at the top of `js/main.js`).
2. **Update Case Study Demo Links / Screenshots**:
   - Edit `js/case-studies-data.js` to replace `videoUrl` (`https://www.youtube.com/@kefpreneur`) with specific YouTube walkthrough URLs or live deliverable links as each demonstration is published.
3. **Test Your Formspree Form**:
   - Visit `/contact/` on the live GitHub Pages URL and submit one test enquiry to verify email delivery to `kefpreneur@gmail.com`.
4. **Connect Your Custom Domain (When Ready)**:
   - Add a `CNAME` file containing your custom domain in the repository root and configure DNS in GitHub Repository → Settings → Pages.
