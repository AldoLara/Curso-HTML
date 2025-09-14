// script.js - Interactividad básica (separado)
// Mantener accesible, sin dependencias externas.

document.addEventListener("DOMContentLoaded", () => {
  // Año en footer
  document.getElementById("year").textContent = new Date().getFullYear();

  // Modal para proyectos
  const projectsGrid = document.getElementById("projectsGrid");
  const modal = document.getElementById("modal");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalTech = document.getElementById("modalTech");
  const modalClose = document.getElementById("modalClose");

  projectsGrid.addEventListener("click", (e) => {
    const card = e.target.closest(".project-card");
    if (!card) return;
    openProjectModal(card);
  });

  // supports keyboard activation
  projectsGrid.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const card = e.target.closest(".project-card");
      if (!card) return;
      openProjectModal(card);
    }
  });

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  function openProjectModal(card) {
    const title = card.dataset.title || "Proyecto";
    const desc = card.dataset.desc || "";
    const tech = card.dataset.tech || "";
    modalTitle.textContent = title;
    modalDesc.textContent = desc;
    modalTech.textContent = `Tecnologías: ${tech}`;
    // Aquí podrías añadir enlaces reales:
    document.getElementById("modalDemo").href = "#";
    document.getElementById("modalRepo").href = "#";
    modal.setAttribute("aria-hidden", "false");
    // focus trap simple
    modal.querySelector(".modal-panel").focus();
  }
  function closeModal() {
    modal.setAttribute("aria-hidden", "true");
  }

  // Theme toggle (simple inversion de variables)
  const themeToggle = document.getElementById("themeToggle");
  let dark = true;
  themeToggle.addEventListener("click", () => {
    dark = !dark;
    themeToggle.setAttribute("aria-pressed", String(!dark));
    if (!dark) {
      document.documentElement.style.setProperty("--bg", "#f6f9ff");
      document.documentElement.style.setProperty("--panel", "rgba(0,0,0,0.03)");
      document.documentElement.style.setProperty("--muted", "rgba(2,6,23,0.6)");
      document.documentElement.style.color = "#081023";
    } else {
      // restaurar valores por defecto (puedes reusar los del CSS)
      document.documentElement.style.removeProperty("--bg");
      document.documentElement.style.removeProperty("--panel");
      document.documentElement.style.removeProperty("--muted");
      document.documentElement.style.removeProperty("color");
    }
  });

  // Form submit (simulado)
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    // Validación simple
    const name = formData.get("name").trim();
    const email = formData.get("email").trim();
    const message = formData.get("message").trim();
    if (!name || !email || !message) {
      status.textContent = "Por favor completa todos los campos.";
      status.style.color = "var(--neon-2)";
      return;
    }

    // Simulamos envío sin recargar (aquí conectas a tu API)
    status.textContent = "Enviando...";
    setTimeout(() => {
      status.textContent = "Mensaje enviado. ¡Gracias!";
      form.reset();
    }, 900);
  });

  // Pequeñas mejoras: reveal on scroll
  const revealItems = document.querySelectorAll(
    ".project-card, .hero-card, .about-me, .contact-card"
  );
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((ent) => {
        if (ent.isIntersecting) ent.target.style.transform = "translateY(0)";
      });
    },
    { threshold: 0.12 }
  );
  revealItems.forEach((i) => {
    i.style.transform = "translateY(18px)";
    i.style.transition = "transform .6s cubic-bezier(.2,.9,.3,1), opacity .6s";
    obs.observe(i);
  });
});
