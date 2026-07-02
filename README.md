# Selva Kumaran's Interactive 3D Portfolio

Welcome to the repository for my personal portfolio! This project is a highly interactive, 3D Mac OS desktop-style web experience built to showcase my skills as a Full-Stack Developer and Cybersecurity enthusiast.

## 🌟 Features

- **3D Laptop Animation:** A heavy, realistic laptop opening sequence powered by CSS 3D transforms and Framer Motion.
- **Mac OS Desktop UI:** A fully functional desktop environment complete with a draggable-style dock, animated tooltips, a top menu bar with a live clock, and a VS Code-themed desktop widget.
- **Interactive Apps (Windows):**
  - 👨‍💻 **About Me (AgencyHero):** Introduction, trust metrics, and a dynamic bento-box grid.
  - 🛠️ **My Skills (SkillsTicker):** Infinite scrolling marquee of technical skills.
  - 🎓 **Education & Certs (CoreSolutions):** Timelines and accordions for certifications and degrees.
  - 📁 **Past Projects:** Grid layout featuring hover-spotlight effects and 3D interactions.
  - 📬 **Contact Me (ProjectConfigurator):** Fully functional contact form integrated with **EmailJS**.
- **Responsive Design:** Intelligently adapts on mobile devices (`< 768px`) by transforming the 3D laptop into a sleek, native mobile app layout spanning `100dvh`.
- **Security Hardened:** Features DOMParser sanitization to prevent XSS attacks and strict HTTP Security Headers configured for Netlify deployment.

## 🚀 Tech Stack

- **Framework:** [React](https://reactjs.org/) + [Vite](https://vitejs.dev/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Email Handling:** [EmailJS](https://www.emailjs.com/)
- **Styling:** Vanilla CSS (CSS Variables, Flexbox, CSS Grid, 3D Transforms)
- **Deployment:** Ready for [Netlify](https://www.netlify.com/) (configured in `netlify.toml`)

## 🛠️ Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/selvafolio.git
   cd selvafolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Environment Variables**
   Create a `.env` file in the root directory (you can use `.env.example` as a template) and add your EmailJS keys to enable the contact form:
   ```env
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```
   Navigate to `http://localhost:5173` to view the portfolio.

## 📦 Building for Production

To create a production-ready build:
```bash
npm run build
```
This will generate optimized static assets in the `dist/` directory.

## 🔒 Security

This portfolio has been professionally audited and includes:
- **0 Vulnerable Dependencies** (Validated via `npm audit`).
- **DOMParser Sanitization:** Replaces vulnerable regex HTML stripping to prevent DOM-based XSS in the contact form.
- **Strict Headers:** `netlify.toml` configured with `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, and `Strict-Transport-Security`.

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
