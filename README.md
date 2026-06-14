# Aditya Verma | Systems & Machine Learning Engineer Portfolio

A premium, interactive, and high-performance portfolio website engineered to showcase systems programming, high-efficiency architectures, and generative AI pipelines. Designed under the design philosophy: **"ETHEREAL BUILD. BRUTAL LOGIC."**

---

## ⚡ Performance Optimizations (120fps+ Lock)

This site is optimized to run at a lock-step **120fps+** on high-refresh-rate displays through custom architectural choices:
- **Compositor-Only Custom Cursor**: Mouse tracking runs entirely on `translate3d(x, y, 0)` transforms instead of standard `left` and `top` properties to avoid browser layout recalculation.
- **Throttled Preloader (30fps)**: The Three.js particle sphere and loading text counter are throttled to a cinematic 30fps to ensure consistent CPU/GPU frames and a filmic transition, freeing resource context before navigating.
- **Optimized WebGL background**: Downscaled WebGL background shader resolution scaling to optimize fragment shader pixel calculations by 75% on lower-end/integrated GPUs.
- **Viewport-Aware Particle Canvases**: Dynamic IntersectionObservers dynamically pause rendering loops (`requestAnimationFrame`) for background particle canvases whenever they are scrolled out of the viewport.

---

## 🚀 Key Features

* **Custom Glassmorphic Cursor**: A state-aware cursor that adjusts borders, size, and applies a hardware-accelerated `backdrop-filter: blur(...)` glow when hovering over projects or navbar items.
* **WebGL swirl Background**: Real-time fluid swirling light leaks and grain effects generated entirely on a custom fragment shader.
* **Interactive Canvas Networks**: A low-CPU particle lattice network simulation that reacts to cursor position in hero and project sections.
* **Secure Telemetry Console**: A custom contact page featuring a secure RSA-4096 / AES-256 session logging transmission simulator.

---

## 🛠️ Tech Stack

- **Core**: HTML5, Vanilla JavaScript (ES6+), CSS3
- **Styling**: TailwindCSS (Custom configuration and utility plugins)
- **3D Graphics**: Three.js (WebGL renderer with buffer geometries)
- **Performance APIs**: IntersectionObserver, requestAnimationFrame, WebGL context

---

## 📦 Local Setup & Installation

Since the portfolio is a static client-side application, you can run it directly:

1. Clone the repository:
   ```bash
   git clone https://github.com/Aditya-0x/Portfolio.git
   ```
2. Navigate to the directory:
   ```bash
   cd Aditya_portfolio
   ```
3. Run a local development web server:
   - Python:
     ```bash
     python -m http.server 8000
     ```
   - Node.js (via `serve` or `live-server`):
     ```bash
     npx serve .
     ```
4. Access the site in your browser at `http://localhost:8000`.
