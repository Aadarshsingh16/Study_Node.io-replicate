# StudyNode.io — Landing Page Replication

An ultra-precise, high-fidelity replication of the **[StudyNode.io](https://www.studynode.io/)** landing page. Built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lenis** smooth momentum scrolling.

---

## ✨ Features & Architecture

- **Ultra-Sheer Glassmorphic Navbar**: Translucent floating pill navbar that dynamically adapts to whatever background is underneath as you scroll down the page. Includes animated mobile drawer navigation.
- **Hero Section**: Large-scale fluid headline with smooth baseline-aligned rotating keyword animation (`student.`, `chapter.`, `subject.`, `concept.`).
- **Interactive Reader & Study Buddy Preview (`01 — Inside StudyNode`)**: 3-column live mockup including Study Spaces sidebar, Chapter 3 active excerpt reader with annotations, and a persistent AI mode selector (`Explain`, `Guide Me`, `Step by Step`).
- **Educator Methodology Section**: 3-column breakdown highlighting how StudyNode is shaped by educators with clean typography and subtle borders.
- **Interactive Proof Section**: Interactive 3-mode study surface (`Explain`, `Guide Me`, `Step by Step`) with multi-turn study cards and dynamic page annotations.
- **How It Works (`02`)**: Framed 2-column header row with 4-step horizontal process cards with alternating vertical stagger.
- **Feature Pillars (`03`)**: Sticky split layout with pure white cards with clean outlines and icon badge containers.
- **For Schools (`04`)**: Dark espresso theme (`#26201B`) featuring a 2x2 glassmorphism card grid and school setup CTA.
- **Designed For Stakeholders**: Large serif decorative quote styling with stacked action rows (`Teach`, `Study`, `Practice`) and 3 stakeholder testimonial cards.
- **Pricing (`05`)**: Transparent 3-tier pricing layout (`Free`, `Pro` with light peach container & amber highlight border, `School`).
- **Comparison Table (`06`)**: 2-column split with descriptive differentiators comparing StudyNode, ChatGPT, and Notion AI.
- **Interactive FAQ Accordion (`07`)**: Accordion cards featuring rotating chevron icons and amber active highlights.
- **Final CTA Banner (`08 — Begin`)**: Floating dark espresso banner card with prominent dual action buttons.
- **Footer**: Pure white footer with structured navigation columns, logo pill, and copyright details.

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite 8](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Smooth Scroll**: [Lenis](https://lenis.darkroom.engineering/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Typography**: [Inter](https://fonts.google.com/specimen/Inter) (Google Fonts)

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- `npm` or `pnpm` or `yarn`

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Aadarshsingh16/Study_Node.io-replicate.git
   cd Study_Node.io-replicate
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

5. **Preview production build**:
   ```bash
   npm run preview
   ```

---

## 🎨 Design Tokens & Palette

| Token | Hex / Style | Purpose |
|---|---|---|
| Canvas Background | `#F9F5EF` | Primary warm page canvas |
| Card Pure White | `#FFFFFF` | Feature pillars, FAQ, and pricing cards |
| Dark Espresso | `#26201B` / `#29221C` | For Schools & Final CTA dark banner |
| Primary Amber | `#C17D2C` / `#E09848` | Brand accent & interactive states |
| Heading Pure Ink | `#1C1A17` | Primary dark headings |
| Secondary Stone | `#B8B2A8` / `#A8A29A` | Soft contrast secondary headline phrases |
| Warm Border Lines | `#E6DFD4` / `#ECE6DE` | Framing divider lines and card borders |

---

## 📱 Responsive Breakpoints

- **Mobile (`< 640px`)**: Single-column vertical layout with hamburger navigation.
- **Tablet (`640px – 1024px`)**: 2-column reflow for cards and footer.
- **Desktop (`> 1024px`)**: Multi-column staggered grids, sticky sidebars, and extra-large fluid typography.

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
