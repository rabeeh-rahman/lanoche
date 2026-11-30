/**
 * ==========================================================================
 * LA NOCHE — SPECIALTY COFFEE & ROASTERY
 * Main Interactive Engine & Motion Controller
 * ==========================================================================
 * 
 * QUICK CONFIGURATION GUIDE:
 * To swap phone numbers, shop name, or map coordinates, simply update the
 * CONFIG object below. All WhatsApp links and map locations will auto-update!
 */

/* --------------------------------------------------------------------------
   0. PAGE LOADER — dismiss after animations complete (~2.2s)
   -------------------------------------------------------------------------- */
(function initLoader() {
  const loader = document.getElementById('page-loader');
  if (!loader) return;

  // Lock scroll while visible
  document.body.classList.add('is-loading');

  // All letter animations finish by ~1.37s; line grows by ~1.8s
  // We wait 2.1s then fade out the curtain (fade takes 0.75s)
  setTimeout(() => {
    loader.classList.add('is-hidden');
    document.body.classList.remove('is-loading');

    // Remove from DOM entirely after fade completes
    setTimeout(() => loader.remove(), 800);
  }, 2100);
})();

const LA_NOCHE_CONFIG = {
  // Replace with your real WhatsApp international phone number (without + or spaces for the URL)
  whatsappNumber: "966501234567",
  whatsappFormatted: "+966 50 123 4567",
  
  // Café details
  shopName: "La Noche Specialty Coffee & Roastery",
  address: "Al Danah District, Al Jubail 35514, Saudi Arabia",
  openingHours: "Daily: 6:00 PM – 12:00 AM",
  email: "concierge@lanochecoffee.com",
  instagram: "@lanoche.coffee",

  // Map coordinates (Latitude, Longitude) — La Noche Cafe, Al Jubail
  coordinates: [27.0195281, 49.6432573],
  googleMapsUrl: "https://maps.app.goo.gl/QX2qGQZTz1Z7Zkc39",

  // Pre-filled greetings
  defaultGreeting: "Hello La Noche concierge, I'd like to inquire about visiting tonight.",
  tableReservationGreeting: "Hello La Noche, I would like to reserve a table for tonight.",
  privateRoomGreeting: "Hello La Noche, I would like to inquire about booking a Private Study Room.",
  matchArenaGreeting: "Hello La Noche, I'd like to reserve seats for the upcoming match screening in the Live Arena.",
};

// Expose config globally
window.LA_NOCHE_CONFIG = LA_NOCHE_CONFIG;

/* --------------------------------------------------------------------------
   1. UTILITY: WHATSAPP URL GENERATOR
   -------------------------------------------------------------------------- */
function getWhatsAppUrl(customMessage) {
  const message = customMessage || LA_NOCHE_CONFIG.defaultGreeting;
  return `https://wa.me/${LA_NOCHE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function showToast(message) {
  let toast = document.querySelector(".toast-notice");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast-notice";
    document.body.appendChild(toast);
  }
  toast.innerHTML = `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#B86B35" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>
    <span>${message}</span>
  `;
  toast.classList.add("is-active");
  setTimeout(() => {
    toast.classList.remove("is-active");
  }, 3200);
}

/* --------------------------------------------------------------------------
   2. INITIALIZE SMOOTH SCROLLING (LENIS)
   -------------------------------------------------------------------------- */
function initSmoothScroll() {
  if (typeof Lenis !== "undefined") {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Silky smooth deceleration
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.5,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Anchor link handling with Lenis
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        const targetId = this.getAttribute("href");
        if (targetId && targetId !== "#") {
          const targetElement = document.querySelector(targetId);
          if (targetElement) {
            e.preventDefault();
            lenis.scrollTo(targetElement, { offset: -70 });
            // Close mobile drawer if open
            closeMobileMenu();
          }
        }
      });
    });
  } else {
    // Fallback native smooth scroll
    document.documentElement.style.scrollBehavior = "smooth";
  }
}

/* --------------------------------------------------------------------------
   3. STICKY GLASS HEADER & NAVIGATION SPY
   -------------------------------------------------------------------------- */
function initHeader() {
  const header = document.querySelector(".site-header");
  const navLinks = document.querySelectorAll(".nav-desktop .nav-link");
  const sections = document.querySelectorAll("section[id]");

  function handleScroll() {
    const scrollY = window.scrollY || window.pageYOffset;
    if (scrollY > 50) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }

    // Nav active spy
    let currentId = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        currentId = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentId}`) {
        link.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();
}

/* --------------------------------------------------------------------------
   4. MOBILE NAVIGATION DRAWER
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const toggleBtn = document.querySelector(".mobile-menu-btn");
  const drawer = document.querySelector(".mobile-nav-drawer");
  const backdrop = document.querySelector(".mobile-nav-backdrop");

  if (!toggleBtn || !drawer || !backdrop) return;

  function toggleMenu() {
    const isOpen = drawer.classList.contains("is-open");
    if (isOpen) {
      closeMobileMenu();
    } else {
      drawer.classList.add("is-open");
      backdrop.classList.add("is-open");
      toggleBtn.classList.add("is-active");
      document.body.style.overflow = "hidden";
    }
  }

  toggleBtn.addEventListener("click", toggleMenu);
  backdrop.addEventListener("click", closeMobileMenu);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) {
      closeMobileMenu();
    }
  });
}

function closeMobileMenu() {
  const toggleBtn = document.querySelector(".mobile-menu-btn");
  const drawer = document.querySelector(".mobile-nav-drawer");
  const backdrop = document.querySelector(".mobile-nav-backdrop");
  if (drawer) drawer.classList.remove("is-open");
  if (backdrop) backdrop.classList.remove("is-open");
  if (toggleBtn) toggleBtn.classList.remove("is-active");
  document.body.style.overflow = "";
}

/* --------------------------------------------------------------------------
   5. MENU CATEGORY FILTERING & 3-ROW TRUNCATION WITH MORE / LESS TOGGLE
   -------------------------------------------------------------------------- */
function initMenuFilter() {
  const filterBtns = document.querySelectorAll(".menu-filter-btn");
  const cards = document.querySelectorAll(".menu-card");
  const toggleBtn = document.getElementById("menu-toggle-btn");
  const toggleWrap = document.querySelector(".menu-load-more-wrap");

  if (!cards.length) return;

  let activeFilter = "all";
  let isExpanded = false;

  // Calculate 3 rows capacity based on responsive layout columns
  function getRowLimit() {
    if (window.innerWidth <= 768) return 3; // 1 column * 3 rows = 3 items
    if (window.innerWidth <= 1024) return 6; // 2 columns * 3 rows = 6 items
    return 9; // 3 columns * 3 rows = 9 items
  }

  function updateMenuDisplay(shouldScroll) {
    const limit = getRowLimit();

    // Collect all cards matching current active category filter
    const matchingCards = [];
    cards.forEach((card) => {
      const itemCategory = (card.getAttribute("data-category") || "").toLowerCase();
      const catList = itemCategory.split(/\s+/);
      if (activeFilter === "all" || catList.includes(activeFilter.toLowerCase())) {
        matchingCards.push(card);
      } else {
        card.style.display = "none";
        card.style.opacity = "0";
      }
    });

    // Determine how many items to display
    const countToShow = isExpanded ? matchingCards.length : limit;

    matchingCards.forEach((card, index) => {
      if (index < countToShow) {
        card.style.display = "flex";
        setTimeout(() => {
          card.style.opacity = "1";
          card.style.transform = "translateY(0)";
        }, 30);
      } else {
        card.style.display = "none";
        card.style.opacity = "0";
      }
    });

    // Update More / Less button state & visibility
    if (toggleWrap && toggleBtn) {
      if (matchingCards.length > limit) {
        toggleWrap.style.display = "flex";
        const textSpan = toggleBtn.querySelector(".toggle-text");
        if (isExpanded) {
          if (textSpan) textSpan.textContent = "Less";
          else toggleBtn.textContent = "Less";
          toggleBtn.classList.add("is-expanded");
        } else {
          if (textSpan) textSpan.textContent = "More";
          else toggleBtn.textContent = "More";
          toggleBtn.classList.remove("is-expanded");
        }
      } else {
        toggleWrap.style.display = "none";
      }
    }

    // When collapsing with "Less", smoothly scroll back to top of menu
    if (shouldScroll) {
      const menuSection = document.getElementById("menu");
      if (menuSection) {
        menuSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  // Category filter buttons
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      activeFilter = btn.getAttribute("data-filter") || "all";
      isExpanded = false; // Reset to 3 rows when switching category
      updateMenuDisplay(false);
    });
  });

  // Toggle button (More / Less)
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      isExpanded = !isExpanded;
      updateMenuDisplay(!isExpanded);
    });
  }

  // Handle window resizing to keep 3-row limit in sync with screen width
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (!isExpanded) {
        updateMenuDisplay(false);
      }
    }, 150);
  });

  // Initial calculation and presentation
  updateMenuDisplay(false);
}

/* --------------------------------------------------------------------------
   6. FACILITIES INTERACTIVE TABS
   -------------------------------------------------------------------------- */
function initFacilitiesTabs() {
  const tabBtns = document.querySelectorAll(".facility-tab-btn");
  const panes = document.querySelectorAll(".facility-pane");

  if (!tabBtns.length || !panes.length) return;

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetTab = btn.getAttribute("data-tab");

      tabBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      panes.forEach((pane) => {
        if (pane.getAttribute("data-pane") === targetTab) {
          pane.classList.add("is-active");
        } else {
          pane.classList.remove("is-active");
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   7. INTERACTIVE STYLIZED DARK MAP (LEAFLET / FALLBACK)
   -------------------------------------------------------------------------- */
function initDarkMap() {
  const mapElement = document.getElementById("dark-map");
  if (!mapElement) return;

  if (typeof L !== "undefined") {
    try {
      const coords = LA_NOCHE_CONFIG.coordinates;
      const map = L.map("dark-map", {
        center: coords,
        zoom: 16,
        scrollWheelZoom: false,
        zoomControl: false,
      });

      // Add dark CartoDB tile layer
      L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
        attribution: '&copy; <a href="https://carto.com/">CARTO</a>',
        subdomains: "abcd",
        maxZoom: 19,
      }).addTo(map);

      // Add luxury animated beacon marker icon
      const customIcon = L.divIcon({
        className: "custom-map-pin-v2",
        html: `
          <div class="custom-map-pin-v2" title="La Noche Café — Click to Open in Google Maps">
            <span class="map-pin-pulse"></span>
            <div class="map-pin-body">
              <svg viewBox="0 0 24 24">
                <path d="M18.5 3H6c-1.1 0-2 .9-2 2v5.71c0 3.83 2.95 7.18 6.78 7.29 3.96.12 7.22-3.06 7.22-7v-1h.5c1.93 0 3.5-1.57 3.5-3.5S20.43 3 18.5 3zm-2 7c0 2.76-2.24 5-5 5s-5-2.24-5-5V5h10v5zm2-3.5c0 .83-.67 1.5-1.5 1.5H16V5h1c.83 0 1.5.67 1.5 1.5zM4 19h16v2H4z"/>
              </svg>
            </div>
          </div>
        `,
        iconSize: [42, 42],
        iconAnchor: [21, 42],
        popupAnchor: [0, -42],
      });

      const marker = L.marker(coords, { icon: customIcon }).addTo(map);

      // Interactive popup with location info and Google Maps CTA
      const popupHtml = `
        <div style="font-family: 'Plus Jakarta Sans', sans-serif; color: #FAF4EB; padding: 6px; min-width: 200px; text-align: left;">
          <h4 style="font-family: 'Cormorant Garamond', serif; font-size: 1.25rem; margin: 0 0 4px; font-weight: 600; color: #FAF4EB;">La Noche Café</h4>
          <p style="font-size: 0.8rem; color: #C4BFB6; margin: 0 0 6px; line-height: 1.4;">${LA_NOCHE_CONFIG.address}</p>
          <p style="font-size: 0.75rem; color: #DE8A48; font-weight: 600; margin: 0 0 10px;">${LA_NOCHE_CONFIG.openingHours}</p>
          <a href="${LA_NOCHE_CONFIG.googleMapsUrl}" target="_blank" rel="noopener noreferrer" 
             style="display: inline-flex; align-items: center; gap: 6px; background: #B86B35; color: #FFFFFF; font-size: 0.75rem; font-weight: 600; text-decoration: none; padding: 6px 12px; border-radius: 4px; letter-spacing: 0.05em; text-transform: uppercase;">
            <span>Open in Google Maps</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
          </a>
        </div>
      `;

      marker.bindPopup(popupHtml, {
        className: "luxury-dark-popup",
        closeButton: true,
      });

      // Clicking marker or clicking the map opens Google Maps
      marker.on("click", () => {
        window.open(LA_NOCHE_CONFIG.googleMapsUrl, "_blank", "noopener,noreferrer");
      });

      map.on("click", (e) => {
        // If clicking map canvas, open Google Maps
        window.open(LA_NOCHE_CONFIG.googleMapsUrl, "_blank", "noopener,noreferrer");
      });

    } catch (err) {
      console.warn("Leaflet initialization fallback:", err);
      renderMapFallback(mapElement);
    }
  } else {
    renderMapFallback(mapElement);
  }
}

function renderMapFallback(mapElement) {
  mapElement.innerHTML = `
    <div style="
      width: 100%;
      height: 100%;
      min-height: 480px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      background: radial-gradient(circle at center, #26221F 0%, #12100E 100%);
      color: #F7F4EF;
      padding: 2rem;
      text-align: center;
      cursor: pointer;
    " onclick="window.open('${LA_NOCHE_CONFIG.googleMapsUrl}', '_blank', 'noopener,noreferrer')">
      <div style="
        width: 68px;
        height: 68px;
        border-radius: 50%;
        background: rgba(184, 107, 53, 0.2);
        border: 2px solid #B86B35;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 1.25rem;
        box-shadow: 0 0 24px rgba(184, 107, 53, 0.4);
      ">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#DE8A48" stroke-width="2">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
          <circle cx="12" cy="10" r="3"></circle>
        </svg>
      </div>
      <h3 style="font-family: 'Cormorant Garamond', serif; font-size: 1.8rem; margin-bottom: 0.5rem; color: #FAF4EB;">${LA_NOCHE_CONFIG.shopName}</h3>
      <p style="font-size: 0.9rem; color: #C4BFB6; max-width: 340px; margin-bottom: 1.5rem;">${LA_NOCHE_CONFIG.address}</p>
      <a href="${LA_NOCHE_CONFIG.googleMapsUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-terracotta" style="font-size: 0.8rem; padding: 0.75rem 1.5rem;" onclick="event.stopPropagation()">
        Open in Google Maps
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
      </a>
    </div>
  `;
}

/* --------------------------------------------------------------------------
   8. FLOATING WHATSAPP ACTION BUTTON & CONCIERGE POPUP
   -------------------------------------------------------------------------- */
function initFloatingWhatsApp() {
  const triggerBtn = document.querySelector(".floating-whatsapp-btn");
  const popupCard = document.querySelector(".whatsapp-popup-card");
  const closeBtn = document.querySelector(".popup-close-btn");
  const quickBtns = document.querySelectorAll(".popup-quick-btn");

  if (!triggerBtn || !popupCard) return;

  function togglePopup(e) {
    e.stopPropagation();
    popupCard.classList.toggle("is-visible");
  }

  triggerBtn.addEventListener("click", togglePopup);

  if (closeBtn) {
    closeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      popupCard.classList.remove("is-visible");
    });
  }

  // Close when clicking outside
  document.addEventListener("click", (e) => {
    if (!popupCard.contains(e.target) && e.target !== triggerBtn) {
      popupCard.classList.remove("is-visible");
    }
  });

  // Handle quick selection options
  quickBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const intent = btn.getAttribute("data-intent");
      let message = LA_NOCHE_CONFIG.defaultGreeting;
      if (intent === "table") message = LA_NOCHE_CONFIG.tableReservationGreeting;
      if (intent === "room") message = LA_NOCHE_CONFIG.privateRoomGreeting;
      if (intent === "arena") message = LA_NOCHE_CONFIG.matchArenaGreeting;
      if (intent === "location") message = `Hello La Noche, could you share the exact location and valet parking details?`;

      window.open(getWhatsAppUrl(message), "_blank", "noopener,noreferrer");
      popupCard.classList.remove("is-visible");
      showToast("Connecting to La Noche WhatsApp concierge...");
    });
  });
}

/* --------------------------------------------------------------------------
   9. QUICK VIEW / DETAIL MODALS
   -------------------------------------------------------------------------- */
function initModals() {
  const modalBackdrop = document.querySelector(".modal-backdrop");
  const modalDialog = document.querySelector(".modal-dialog");
  const modalBody = document.querySelector(".modal-body");
  const closeBtn = document.querySelector(".modal-close-btn");

  if (!modalBackdrop || !modalBody) return;

  function closeModal() {
    modalBackdrop.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalBackdrop.classList.contains("is-open")) {
      closeModal();
    }
  });

  // Expose modal trigger globally
  window.openItemModal = function (title, p2, p3, p4, p5, p6) {
    let category, notes, image, originDetails;
    if (p6 !== undefined) {
      // Backward compatibility if called with (title, price, category, notes, image, originDetails)
      category = p3;
      notes = p4;
      image = p5;
      originDetails = p6;
    } else {
      // (title, category, notes, image, originDetails)
      category = p2;
      notes = p3;
      image = p4;
      originDetails = p5;
    }

    const waText = `Hi La Noche, I would like to inquire about ordering / tasting "${title}".`;
    const waLink = getWhatsAppUrl(waText);

    modalBody.innerHTML = `
      <div style="display: flex; flex-direction: column; gap: 1.5rem;">
        <div style="aspect-ratio: 16/9; border-radius: 6px; overflow: hidden; background: #12100E;">
          <img src="${image}" alt="${title}" style="width: 100%; height: 100%; object-fit: cover;" onerror="this.src='https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=85'">
        </div>
        <div>
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.5rem;">
            <span class="label-caps" style="color: #B86B35;">${category || 'Specialty Selection'}</span>
          </div>
          <h3 style="font-family: var(--font-poppins, 'Poppins', sans-serif); font-size: 2rem; color: #F7F4EF; line-height: 1.15; margin-bottom: 0.75rem;">${title}</h3>
          <p style="font-family: var(--font-poppins, 'Poppins', sans-serif); font-size: 0.95rem; color: #D6D3D1; line-height: 1.7; margin-bottom: 1.5rem;">${notes}</p>
          
          <div style="background: rgba(247, 244, 239, 0.05); border: 1px solid rgba(229, 222, 201, 0.1); border-radius: 6px; padding: 1.25rem; margin-bottom: 1.75rem;">
            <h4 style="font-family: var(--font-poppins, 'Poppins', sans-serif); font-size: 1.15rem; color: #E5DEC9; margin-bottom: 0.5rem;">Artisanal Notes & Preparation</h4>
            <p style="font-family: var(--font-poppins, 'Poppins', sans-serif); font-size: 0.85rem; color: #A8A29E; line-height: 1.6;">${originDetails || "Crafted with calibrated slow extraction, highlighting delicate florals, stewed stone fruits, and a lingering cacao finish."}</p>
          </div>

          <div style="display: flex; gap: 1rem; align-items: center;">
            <a href="${waLink}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp-solid" style="flex-grow: 1; font-family: var(--font-poppins, 'Poppins', sans-serif);">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.301-.15-1.78-.878-2.056-.979-.276-.1-.476-.15-.676.15s-.777.98-.952 1.18c-.176.201-.351.226-.652.075s-1.27-.468-2.42-1.493c-.895-.798-1.5-1.784-1.675-2.085s-.019-.464.132-.614c.135-.135.301-.351.451-.527.151-.176.201-.301.301-.501s.05-.376-.025-.527c-.075-.15-.676-1.629-.927-2.231-.244-.587-.492-.507-.676-.516l-.576-.01c-.2 0-.527.075-.802.376s-1.053 1.028-1.053 2.508 1.078 2.909 1.229 3.11c.15.2 2.122 3.24 5.141 4.544.718.311 1.278.497 1.715.636.721.23 1.378.197 1.897.12.578-.087 1.78-.727 2.03-1.429.251-.702.251-1.303.176-1.429-.076-.126-.276-.201-.577-.351z"/></svg>
              Inquire via WhatsApp
            </a>
          </div>
        </div>
      </div>
    `;

    modalBackdrop.classList.add("is-open");
    document.body.style.overflow = "hidden";
  };
}

/* --------------------------------------------------------------------------
   10. SCROLL REVEALS & PARALLAX
   -------------------------------------------------------------------------- */
function initScrollAnimations() {
  const revealElements = document.querySelectorAll(".reveal-fade-up, .stagger-parent");

  if (!revealElements.length) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          obs.unobserve(entry.target);
        }
      });
    },
    {
      root: null,
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   11. HERO RISING STEAM & NOCTURNAL EMBERS (CANVAS SYSTEM)
   -------------------------------------------------------------------------- */
function initHeroSteam() {
  const canvas = document.getElementById("hero-steam-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let width, height;
  let particles = [];
  const particleCount = 28;

  function resize() {
    width = canvas.width = canvas.parentElement.offsetWidth || window.innerWidth;
    height = canvas.height = canvas.parentElement.offsetHeight || window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize, { passive: true });

  class SteamParticle {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      this.x = width * (0.35 + Math.random() * 0.3); // Concentrated around central coffee pour
      this.y = initial ? height * (0.4 + Math.random() * 0.6) : height * 0.88;
      this.radius = 24 + Math.random() * 45;
      this.vx = (Math.random() - 0.5) * 0.45;
      this.vy = -(0.35 + Math.random() * 0.55); // Slow, deliberate rise
      this.maxLife = 180 + Math.random() * 140;
      this.life = initial ? Math.random() * this.maxLife : 0;
      this.maxAlpha = 0.05 + Math.random() * 0.08;
      // Slight warm amber tint
      this.isAmber = Math.random() > 0.65;
    }

    update() {
      this.life++;
      this.x += this.vx + Math.sin(this.life * 0.02) * 0.3;
      this.y += this.vy;
      this.radius += 0.22; // Gently expands as it ascends

      if (this.life >= this.maxLife || this.y < -this.radius) {
        this.reset();
      }
    }

    draw() {
      const progress = this.life / this.maxLife;
      // Fade in, hold, then fade out
      let alpha;
      if (progress < 0.25) {
        alpha = (progress / 0.25) * this.maxAlpha;
      } else {
        alpha = (1 - (progress - 0.25) / 0.75) * this.maxAlpha;
      }

      const grad = ctx.createRadialGradient(
        this.x, this.y, 0,
        this.x, this.y, this.radius
      );

      if (this.isAmber) {
        grad.addColorStop(0, `rgba(212, 132, 70, ${alpha * 1.2})`);
        grad.addColorStop(0.5, `rgba(184, 107, 53, ${alpha * 0.5})`);
        grad.addColorStop(1, "rgba(28, 25, 23, 0)");
      } else {
        grad.addColorStop(0, `rgba(247, 244, 239, ${alpha})`);
        grad.addColorStop(0.6, `rgba(229, 222, 201, ${alpha * 0.4})`);
        grad.addColorStop(1, "rgba(28, 25, 23, 0)");
      }

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new SteamParticle());
  }

  let animationFrameId;
  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach((p) => {
      p.update();
      p.draw();
    });
    animationFrameId = requestAnimationFrame(animate);
  }
  animate();
}

/* --------------------------------------------------------------------------
   12. COFFEE VIBE MUSIC PLAYER — 10 Royalty-Free Tracks (CC0 / Public Domain)
   -------------------------------------------------------------------------- */

const coffeePlaylist = [
  {
    title: "Café Parisien",
    artist: "MaxKoMusic",
    url: "https://cdn.pixabay.com/download/audio/2022/10/25/audio_946e4d9e3a.mp3"
  },
  {
    title: "Warm Coffee",
    artist: "Lesfm",
    url: "https://cdn.pixabay.com/download/audio/2022/03/10/audio_270f36571f.mp3"
  },
  {
    title: "Jazz In Paris",
    artist: "Media Right Productions",
    url: "https://cdn.pixabay.com/download/audio/2022/08/23/audio_d16737dc28.mp3"
  },
  {
    title: "Lofi Study",
    artist: "Lesfm",
    url: "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3"
  },
  {
    title: "Chillout Lounge",
    artist: "Lesfm",
    url: "https://cdn.pixabay.com/download/audio/2021/11/13/audio_cb4f9fb220.mp3"
  },
  {
    title: "Acoustic Coffee",
    artist: "Olexy",
    url: "https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0c6ff1bab.mp3"
  },
  {
    title: "Night Jazz",
    artist: "MaxKoMusic",
    url: "https://cdn.pixabay.com/download/audio/2021/09/06/audio_df98b6c0e2.mp3"
  },
  {
    title: "Soft Bossa Nova",
    artist: "Lesfm",
    url: "https://cdn.pixabay.com/download/audio/2022/10/18/audio_49b9bcf2ea.mp3"
  },
  {
    title: "Midnight Espresso",
    artist: "Olexy",
    url: "https://cdn.pixabay.com/download/audio/2021/11/25/audio_91b32e02c3.mp3"
  },
  {
    title: "Late Night Drive",
    artist: "Lesfm",
    url: "https://cdn.pixabay.com/download/audio/2022/08/02/audio_884fe92c21.mp3"
  }
];

let currentTrackIndex = -1;
let isAudioPlaying = false;
let audioEl = null;

// Fisher-Yates shuffle for true randomness
function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

let shuffledPlaylist = shuffleArray(coffeePlaylist);

function getNextTrack() {
  currentTrackIndex = (currentTrackIndex + 1) % shuffledPlaylist.length;
  // Re-shuffle when we've gone through all tracks
  if (currentTrackIndex === 0) shuffledPlaylist = shuffleArray(coffeePlaylist);
  return shuffledPlaylist[currentTrackIndex];
}

function initAmbientSound() {
  const toggleBtn = document.getElementById("ambient-sound-toggle");
  const labelEl    = document.getElementById("sound-label-text");
  audioEl = document.getElementById("ambient-audio");
  if (!toggleBtn || !audioEl) return;

  audioEl.volume = 0.55;

  // Auto-advance to next random track when one ends
  audioEl.addEventListener("ended", () => {
    playNextTrack(labelEl);
  });

  toggleBtn.addEventListener("click", () => {
    if (isAudioPlaying) {
      audioEl.pause();
      toggleBtn.classList.remove("is-playing");
      if (labelEl) labelEl.textContent = "Coffee Vibes";
      isAudioPlaying = false;
      showToast("Music paused.");
    } else {
      playNextTrack(labelEl);
      toggleBtn.classList.add("is-playing");
      isAudioPlaying = true;
    }
  });
}

function playNextTrack(labelEl) {
  const track = getNextTrack();
  audioEl.src = track.url;
  audioEl.load();
  audioEl.play().catch(() => {
    // Browser autoplay policy — silently fail until user interacts again
  });
  if (labelEl) labelEl.textContent = track.title;
  showToast(`♪ Now playing: ${track.title} — ${track.artist}`);
}

/* --------------------------------------------------------------------------
   13. MAGNETIC BUTTON PHYSICS
   -------------------------------------------------------------------------- */
function initMagneticButtons() {
  // Only enable on desktop mouse devices
  if (window.matchMedia("(pointer: coarse)").matches) return;

  const magneticElements = document.querySelectorAll(".magnetic-btn, .floating-whatsapp-btn");

  magneticElements.forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      // Magnetic pull factor (smooth damping)
      const pull = 0.28;
      el.style.transform = `translate3d(${x * pull}px, ${y * pull}px, 0)`;
    });

    el.addEventListener("mouseleave", () => {
      el.style.transform = "translate3d(0px, 0px, 0)";
    });
  });
}

/* --------------------------------------------------------------------------
   14. MENU LAYOUT TOGGLE & HORIZONTAL REEL SCROLL
   -------------------------------------------------------------------------- */
function initMenuLayoutToggle() {
  const toggleBtns = document.querySelectorAll(".view-mode-btn");
  const menuGrid = document.querySelector(".menu-grid");
  const reelNav = document.querySelector(".reel-nav-arrows");
  const prevBtn = document.querySelector(".reel-prev-btn");
  const nextBtn = document.querySelector(".reel-next-btn");

  if (!toggleBtns.length || !menuGrid) return;

  toggleBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-mode");
      toggleBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      if (mode === "reel") {
        menuGrid.classList.add("is-reel-view");
        if (reelNav) reelNav.style.display = "flex";
      } else {
        menuGrid.classList.remove("is-reel-view");
        if (reelNav) reelNav.style.display = "none";
      }
    });
  });

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener("click", () => {
      menuGrid.scrollBy({ left: -360, behavior: "smooth" });
    });
    nextBtn.addEventListener("click", () => {
      menuGrid.scrollBy({ left: 360, behavior: "smooth" });
    });
  }
}

/* --------------------------------------------------------------------------
   15. MAP VIEW SWITCHER (LEAFLET VS GOOGLE MAPS EMBED)
   -------------------------------------------------------------------------- */
function initMapViewSwitcher() {
  const switchBtns = document.querySelectorAll(".map-switch-btn");
  const leafletMap = document.getElementById("dark-map");
  const embedMap = document.getElementById("google-maps-embed");

  if (!switchBtns.length || !leafletMap || !embedMap) return;

  switchBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const view = btn.getAttribute("data-view");
      switchBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      if (view === "embed") {
        leafletMap.style.display = "none";
        embedMap.style.display = "block";
      } else {
        embedMap.style.display = "none";
        leafletMap.style.display = "block";
      }
    });
  });
}

/* --------------------------------------------------------------------------
   16. FACILITIES DUAL VIEW (TABS VS 4-CARD EDITORIAL GRID)
   -------------------------------------------------------------------------- */
function initFacilitiesViewSwitcher() {
  const viewBtns = document.querySelectorAll(".facilities-mode-btn");
  const tabsContainer = document.querySelector(".facilities-tabs-nav");
  const paneContainer = document.querySelector(".facility-pane-container");
  const allGrid = document.querySelector(".facilities-all-grid");

  if (!viewBtns.length || !tabsContainer || !allGrid) return;

  viewBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-mode");
      viewBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      if (mode === "grid") {
        tabsContainer.style.display = "none";
        paneContainer.style.display = "none";
        allGrid.classList.add("is-active");
      } else {
        tabsContainer.style.display = "flex";
        paneContainer.style.display = "block";
        allGrid.classList.remove("is-active");
      }
    });
  });
}

/* --------------------------------------------------------------------------
   17. NEWSLETTER & QUICK INTERACTIONS
   -------------------------------------------------------------------------- */
function initForms() {
  const newsletterForm = document.querySelector(".newsletter-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector(".newsletter-input");
      if (input && input.value) {
        showToast("Thank you for joining the La Noche Night Guild list.");
        input.value = "";
      }
    });
  }
}

/* --------------------------------------------------------------------------
   18. MAIN INITIALIZATION
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  initSmoothScroll();
  initHeader();
  initMobileMenu();
  initMenuFilter();
  initMenuLayoutToggle();
  initFacilitiesTabs();
  initFacilitiesViewSwitcher();
  initDarkMap();
  initMapViewSwitcher();
  initFloatingWhatsApp();
  initModals();
  initScrollAnimations();
  initHeroSteam();
  initAmbientSound();
  initMagneticButtons();
  initForms();
});
