document.addEventListener("DOMContentLoaded", () => {
  const HOTEL_WA = "5493447574985";

  // 1. Control de Skeleton Loaders para todas las imágenes
  const skeletonBoxes = document.querySelectorAll(".skeleton-box");
  skeletonBoxes.forEach((box) => {
    const img = box.querySelector("img");
    if (!img) {
      box.classList.add("is-loaded");
      return;
    }

    const markLoaded = () => box.classList.add("is-loaded");

    if (img.complete && img.naturalWidth > 0) {
      markLoaded();
    } else {
      img.addEventListener("load", markLoaded, { once: true });
      img.addEventListener("error", markLoaded, { once: true });
      // Respaldo de seguridad por si la red tarda demasiado
      setTimeout(markLoaded, 3500);
    }
  });

  // 2. Menú móvil hamburguesa
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Fechas mínimas en inputs de Check-in / Check-out
  const today = new Date().toISOString().split("T")[0];
  ["qCheckin", "qCheckout", "fCheckin", "fCheckout"].forEach((id) => {
    const input = document.getElementById(id);
    if (input) input.min = today;
  });

  const syncDates = (inId, outId) => {
    const inEl = document.getElementById(inId);
    const outEl = document.getElementById(outId);
    if (!inEl || !outEl) return;
    inEl.addEventListener("change", () => {
      outEl.min = inEl.value || today;
      if (outEl.value && outEl.value < inEl.value) {
        outEl.value = inEl.value;
      }
    });
  };
  syncDates("qCheckin", "qCheckout");
  syncDates("fCheckin", "fCheckout");

  // 4. Botones "Consultar disponibilidad" en tarjetas de habitaciones
  document.querySelectorAll(".select-room-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const roomName = btn.dataset.room;
      const fRoom = document.getElementById("fRoom");
      if (fRoom && roomName) {
        fRoom.value = roomName;
      }
      document.getElementById("reservar")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  // 5. Envío a WhatsApp desde barra rápida del Hero
  const quickForm = document.getElementById("quickBookingForm");
  if (quickForm) {
    quickForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const checkin = document.getElementById("qCheckin").value;
      const checkout = document.getElementById("qCheckout").value;
      const room = document.getElementById("qRoom").value;
      const guests = document.getElementById("qGuests").value;

      const text = [
        "Hola, quisiera consultar disponibilidad y tarifas en *Nuevo Hotel Río de los Pájaros*:",
        `• *Entrada:* ${checkin}`,
        `• *Salida:* ${checkout}`,
        `• *Habitación:* ${room}`,
        `• *Pasajeros:* ${guests}`,
      ].join("\n");

      window.open(`https://wa.me/${HOTEL_WA}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    });
  }

  // 6. Envío a WhatsApp desde formulario completo
  const fullForm = document.getElementById("fullBookingForm");
  if (fullForm) {
    fullForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("fName").value.trim();
      const room = document.getElementById("fRoom").value;
      const checkin = document.getElementById("fCheckin").value;
      const checkout = document.getElementById("fCheckout").value;
      const notes = document.getElementById("fGuests").value.trim();

      const text = [
        `Hola, soy *${name}*. Quisiera consultar disponibilidad en *Nuevo Hotel Río de los Pájaros*:`,
        `• *Entrada:* ${checkin}`,
        `• *Salida:* ${checkout}`,
        `• *Habitación:* ${room}`,
        notes ? `• *Comentarios:* ${notes}` : "",
      ]
        .filter(Boolean)
        .join("\n");

      window.open(`https://wa.me/${HOTEL_WA}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    });
  }

  // 7. Filtro de Galería y Lightbox
  const filterBtns = document.querySelectorAll(".filter-btn");
  const galleryItems = document.querySelectorAll(".gallery-item");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;

      galleryItems.forEach((item) => {
        const match = filter === "all" || item.dataset.category === filter;
        item.classList.toggle("is-hidden", !match);
      });
    });
  });

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");
      const cap = item.querySelector("figcaption");
      if (!img || !lightbox) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = cap ? cap.textContent : "";
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  };

  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });
});