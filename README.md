# Bongani Grand Groenewaldt — Developer & Security Portfolio

Personal portfolio web application showcasing full-stack software engineering, systems programming, and defensive cybersecurity/OSINT work by **Bongani Grand Groenewaldt** (GitHub: [@Grand23](https://github.com/Grand23)), based in Johannesburg, South Africa.

## Overview

Built with semantic HTML5, custom CSS, and vanilla JavaScript, this site presents:

- **Hero & Positioning:** Full-stack development, cybersecurity, and networking focus for software engineering, junior developer, and SOC/security analyst roles.
- **About & Education:** Academic progression from NCV Level 4 IT & Computer Science (Top Achiever, EWC Kathorus Campus) to BSc Computer Science & Information Systems at UNISA, alongside CodeTribe (mLab) and Cisco Networking Academy training.
- **Selected Work & Investigations:** Project cards and expandable case studies covering **G-Invoicer**, **Endpoint Geolocation & Device Recovery** (OSINT, GPS coordinate verification, and law-enforcement evidence handoff), **Online Library Management System** (C++ / Qt 6), and web/mobile applications.
- **Toolkit & Roadmap:** Structured breakdown of languages, web/mobile frameworks, backend/databases, security/OSINT/DevOps tooling, desktop GUI development, and digital operations.
- **Direct Contact:** Quick actions for phone, email (with clipboard copy and live status feedback), and GitHub.

## Key Features

- **Theme Persistence & System Preference Sync:** Inline head script initializes `light` or `dark` theme before first paint using `localStorage` and `prefers-color-scheme`, keeping `<meta name="theme-color">` in sync.
- **Expandable Case Studies:** Native `<details>` / `<summary>` blocks for deeper architectural and security trade-off notes without cluttering the card grid.
- **Accessibility & Semantics:** Skip-to-content link, landmark regions with `aria-labelledby`, `<time>` elements on milestones, `rel="noopener noreferrer"` on external links, and `aria-live="polite"` toast notifications.

## Project Structure

```text
.
├── index.html            # Main portfolio markup and case studies
├── styles.css            # Layout, theming, card visuals, and responsive styles
├── script.js             # Navigation, theme toggle, scroll progress, and copy-email logic
└── assets/
    ├── bongani-portrait.jpg
    └── favicon.svg
