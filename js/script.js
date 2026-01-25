/* =========================
   DOM READY
========================= */
document.addEventListener("DOMContentLoaded", () => {
    loadServices();
  });
  
  /* =========================
     LOAD SERVICES (JSON)
  ========================= */
  function loadServices() {
    fetch("data/data.json")
      .then(response => {
        if (!response.ok) {
          throw new Error("Error al cargar los datos");
        }
        return response.json();
      })
      .then(data => renderServices(data.services))
      .catch(error => {
        console.error("Error:", error);
        showServiceError();
      });
  }
  
  /* =========================
     RENDER SERVICES
  ========================= */
  function renderServices(services) {
  const container = document.getElementById("services-container");

  if (!container || !services || services.length === 0) {
    showServiceError();
    return;
  }

  container.innerHTML = ""; // limpia antes de renderizar

  services.forEach(service => {
    const card = document.createElement("article");
    card.classList.add("service-card");

    card.innerHTML = `
      <img src="${service.icon}" alt="${service.title}">
      <h3>${service.title}</h3>
      <p>${service.description}</p>
      <a href="#contacto" class="btn-primary">  
        Solicitar
      </a>
    `; /* boton en card*/

    container.appendChild(card);
  });
}

  /* =========================
     ERROR HANDLER
  ========================= */
  function showServiceError() {
    const container = document.getElementById("services-container");
    if (!container) return;
  
    container.innerHTML = `
      <p style="text-align:center; color:#9ca3af;">
        No fue posible cargar las áreas de práctica en este momento.
      </p>
    `;
  }
  
  /* =========================
     FUTURE EXTENSIONS (READY)
  ========================= */
  
  /*
  1. FORM VALIDATION
  ---------------------------------
  document.querySelector(".contact-form").addEventListener("submit", e => {
    e.preventDefault();
    // Validar campos
    // Enviar datos
  });
  */
  
  /*
  2. ACTIVE NAV ON SCROLL
  ---------------------------------
  const sections = document.querySelectorAll("section[id]");
  window.addEventListener("scroll", () => {
    const scrollY = window.pageYOffset;
  
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute("id");
  
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        document
          .querySelector(`.nav a[href="#${sectionId}"]`)
          ?.classList.add("active");
      } else {
        document
          .querySelector(`.nav a[href="#${sectionId}"]`)
          ?.classList.remove("active");
      }
    });
  });
  */
  
  /*
  3. ANALYTICS / TRACKING
  ---------------------------------
  function trackCTA() {
    console.log("CTA clicked");
  }
  */