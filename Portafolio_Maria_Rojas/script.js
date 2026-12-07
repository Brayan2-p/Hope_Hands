// Carga automática de imágenes de proyectos: prueba varias carpetas, nombres y extensiones.
document.querySelectorAll("img[data-names]").forEach(img => {
  const folders = img.dataset.folders.split("|");
  const names = img.dataset.names.split("|");
  const exts = ["jpg", "jpeg", "png", "webp", "svg", "JPG", "JPEG", "PNG"];
  const candidates = [];
  folders.forEach(f => names.forEach(n => exts.forEach(e => candidates.push(`${f}/${n}.${e}`))));
  let i = 0;
  const holder = img.closest(".project-image, .tile-visual");
  const next = () => {
    if (i >= candidates.length) {
      img.onerror = null;
      if (holder) holder.classList.add("failed");
      return;
    }
    img.src = encodeURI(candidates[i++]);
  };
  img.onerror = next;
  next();
});

// Navegación móvil, enlaces activos y visor de imágenes.
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
const navLinks = [...document.querySelectorAll(".main-nav a")];

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "×" : "☰";
});

navLinks.forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});

const sections = [...document.querySelectorAll("main section[id]")];
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach(section => observer.observe(section));
}

// Visor ampliado: cualquier imagen de proyecto o retrato que cargue correctamente.
const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox.querySelector("img");
document.querySelectorAll(".project-image:not(.project-logo) img, .portrait-card img, .tile-visual img").forEach(img => {
  img.addEventListener("click", () => {
    if (!img.complete || !img.naturalWidth) return;
    lightboxImage.src = img.src;
    lightboxImage.alt = img.alt;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  });
  img.style.cursor = "zoom-in";
});
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
}
lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", event => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeLightbox();
});