# FSD

# 🚀 Rameshwar — Portfolio Website

A modern, responsive personal portfolio website built with **HTML**, **CSS**, and **JavaScript**. Showcasing projects, skills, experience, and a contact form — all wrapped in a sleek dark/light theme UI with smooth animations.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## ✨ Features

- **Dark / Light Theme** — Toggle between themes with persistent preference via `localStorage`
- **Responsive Design** — Fully optimized for desktop, tablet, and mobile (down to 360px)
- **Preloader** — Animated loading screen with progress bar
- **Typing Effect** — Auto-cycling role titles in the hero section
- **Scroll Animations** — Reveal-on-scroll effects for sections and elements
- **Quick Navigation Modal** — Press `Ctrl + K` to open a spotlight-style search/nav overlay
- **Draggable Skill Chips** — Rearrange skill tags via drag-and-drop (desktop & touch)
- **Animated Counters** — Stats count up when scrolled into view
- **Contact Form** — Client-side validation with [Web3Forms](https://web3forms.com/) integration
- **Back to Top Button** — Appears on scroll for easy navigation
- **Active Nav Highlighting** — Navigation links highlight based on current scroll position
- **Mobile Hamburger Menu** — Slide-in menu with backdrop overlay

## 📂 Project Structure

```
portfolio website/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # All styles (themes, layout, animations, responsive)
├── js/
│   └── script.js       # Interactive functionality (theme, typing, scroll, form, etc.)
├── images/
│   └── me.jpg          # Profile photo
└── README.md
```

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| **HTML5** | Semantic markup, SEO meta tags, Open Graph |
| **CSS3** | Custom properties, Flexbox, Grid, animations, media queries |
| **JavaScript (Vanilla)** | DOM manipulation, IntersectionObserver-style scroll logic, drag-and-drop |
| **Google Fonts** | Inter, Space Grotesk, JetBrains Mono |
| **Font Awesome 6** | Icon library |
| **Web3Forms** | Contact form submission API |

## 🚀 Getting Started

### Prerequisites

No build tools or dependencies needed — just a browser!

### Run Locally

1. **Clone the repository**
   ```bash
   git clone https://github.com/Rameshwar-18/portfolio-website.git
   cd portfolio-website
   ```

2. **Open in browser**
   - Simply open `index.html` in your browser, **or**
   - Use a live server extension (e.g. VS Code Live Server) for a better dev experience

### Contact Form Setup

The contact form uses [Web3Forms](https://web3forms.com/). To enable it:

1. Get a free access key at [web3forms.com](https://web3forms.com/)
2. Replace `YOUR_ACCESS_KEY_HERE` in `index.html` with your key:
   ```html
   <input type="hidden" name="access_key" value="your-actual-key-here" />
   ```

## 📱 Sections

| Section | Description |
|---|---|
| **Hero** | Introduction with profile image, typing animation, and CTA buttons |
| **Experience** | Timeline cards showcasing work experience |
| **Projects** | Grid of project cards with live demo & GitHub links |
| **About** | Bio, stats (years of experience, projects, clients), and social links |
| **Skills** | Draggable skill chip cloud (React, Node.js, TypeScript, etc.) |
| **Contact** | Contact info cards + validated form |

## 🎨 Customization

- **Colors & Theme** — Edit CSS custom properties in `:root` and `[data-theme="light"]` inside `css/style.css`
- **Typing Words** — Modify the `typingWords` array in `js/script.js`
- **Skills** — Add or remove `.skill-chip` elements in `index.html`
- **Projects** — Add new `.project__card` blocks in the projects section
- **Fonts** — Swap Google Fonts links in the `<head>` of `index.html`

## 🔗 Connect

- **GitHub** — [github.com/Rameshwar-18](https://github.com/Rameshwar-18)
- **LinkedIn** — [linkedin.com/in/rameshwar-swami-8469672b1](https://www.linkedin.com/in/rameshwar-swami-8469672b1/)
- **Twitter/X** — [x.com/rameshwar_1805](https://x.com/rameshwar_1805)
- **Email** — rameshwarswami2404@gmail.com

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Designed & Developed by **Rameshwar** © 2026

