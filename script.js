
/* =================================================
   REXIN — INTERACTIVE EXPERIENCE
   Adaptive interface | Glass navigation | Dock
================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".header");
  const nav = document.querySelector("nav");

  if (!header || !nav) return;

  // Inject interface styling
  const style = document.createElement("style");

  style.textContent = `
    .rexin-controls {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .rexin-control {
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--text);
      padding: 9px 13px;
      border-radius: 12px;
      cursor: pointer;
      font-size: 1rem;
    }

    .rexin-control:hover {
      border-color: var(--accent);
    }

    .rexin-menu-button {
      display: none;
    }

    .rexin-dock {
      position: fixed;
      z-index: 200;
      bottom: 18px;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      gap: 9px;
      padding: 10px 14px;
      border: 1px solid var(--border);
      border-radius: 22px;
      background: var(--surface-glass);
      backdrop-filter: blur(24px);
      -webkit-backdrop-filter: blur(24px);
      box-shadow: var(--shadow);
    }

    .rexin-dock a {
      width: 42px;
      height: 42px;
      display: grid;
      place-items: center;
      border-radius: 13px;
      color: var(--text);
      font-size: 1.1rem;
      transition: .2s;
    }

    .rexin-dock a:hover {
      background: var(--surface);
      color: var(--accent);
      transform: translateY(-5px);
    }

    .rexin-reveal {
      opacity: 0;
      transform: translateY(22px);
      transition: opacity .7s ease, transform .7s ease;
    }

    .rexin-reveal.visible {
      opacity: 1;
      transform: translateY(0);
    }

    @media (max-width: 700px) {
      .rexin-menu-button {
        display: block;
      }

      .header nav {
        display: none;
        flex-direction: column;
        align-items: flex-start;
        width: 100%;
        padding: 15px 5px;
      }

      .header nav.open {
        display: flex;
      }

      .rexin-dock {
        bottom: 10px;
        gap: 5px;
        padding: 8px;
      }

      .rexin-dock a {
        width: 38px;
        height: 38px;
      }
    }

    [data-theme="dark"] {
      color-scheme: dark;
      --bg: #070B14;
      --surface: #101A2B;
      --surface-glass: rgba(19,34,55,.82);
      --text: #F3F7FF;
      --muted: #9BAFC8;
      --accent: #00D9FF;
      --border: rgba(151,190,230,.15);
    }

    [data-theme="light"] {
      color-scheme: light;
      --bg: #F2F6FC;
      --surface: #FFFFFF;
      --surface-glass: rgba(255,255,255,.85);
      --text: #142238;
      --muted: #5D6F85;
      --accent: #007FAD;
      --border: rgba(30,60,100,.13);
    }
  `;

  document.head.appendChild(style);

  // Appearance setting
  const savedTheme = localStorage.getItem("rexin-theme");

  if (savedTheme) {
    document.documentElement.dataset.theme = savedTheme;
  }

  const themeButton = document.createElement("button");
  themeButton.className = "rexin-control";
  themeButton.type = "button";
  themeButton.setAttribute("aria-label", "Change appearance");

  function updateThemeButton() {
    const theme = document.documentElement.dataset.theme;
    themeButton.textContent = theme === "light" ? "☀️" : "🌙";
  }

  updateThemeButton();

  themeButton.addEventListener("click", () => {
    const current = document.documentElement.dataset.theme ||
      (window.matchMedia("(prefers-color-scheme: light)").matches
        ? "light" : "dark");

    const next = current === "dark" ? "light" : "dark";

    document.documentElement.dataset.theme = next;
    localStorage.setItem("rexin-theme", next);
    updateThemeButton();
  });

  // Mobile menu
  const menuButton = document.createElement("button");
  menuButton.className = "rexin-control rexin-menu-button";
  menuButton.type = "button";
  menuButton.textContent = "☰";
  menuButton.setAttribute("aria-label", "Toggle navigation");
  menuButton.setAttribute("aria-expanded", "false");

  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "✕" : "☰";
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.textContent = "☰";
    });
  });

  const controls = document.createElement("div");
  controls.className = "rexin-controls";
  controls.append(menuButton, themeButton);
  header.appendChild(controls);

  // Floating desktop-inspired dock
  const dock = document.createElement("div");
  dock.className = "rexin-dock";
  dock.setAttribute("aria-label", "Quick navigation");

  const dockItems = [
    ["⌂", "Home", "#top"],
    ["✧", "Ecosystem", "#ecosystem"],
    ["◈", "About", "#about"],
    ["✉", "Contact", "#contact"]
  ];

  dockItems.forEach(([symbol, label, destination]) => {
    const link = document.createElement("a");
    link.href = destination;
    link.textContent = symbol;
    link.title = label;
    link.setAttribute("aria-label", label);
    dock.appendChild(link);
  });

  document.body.appendChild(dock);

  // Smooth reveal animations
  const revealItems = document.querySelectorAll(
    "section, article, footer"
  );

  revealItems.forEach(item => item.classList.add("rexin-reveal"));

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("visible"));
  }

  // Return to top when clicking Home
  if (!document.getElementById("top")) {
    document.body.id = "top";
  }
});
