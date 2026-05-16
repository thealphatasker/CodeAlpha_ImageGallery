// ===================================
// IMAGE GALLERY DATA
// ===================================

const galleryData = [
  // Nature Category
  {
    id: 1,
    title: "Mountain Sunrise",
    category: "nature",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop",
  },
  {
    id: 2,
    title: "Forest Path",
    category: "nature",
    image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=600&fit=crop",
  },
  {
    id: 3,
    title: "Ocean Waves",
    category: "nature",
    image:
      "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800&h=600&fit=crop",
  },
  {
    id: 4,
    title: "Desert Dunes",
    category: "nature",
    image:
      "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=800&h=600&fit=crop",
  },

  // Travel Category
  {
    id: 5,
    title: "Eiffel Tower",
    category: "travel",
    image:
      "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=800&h=600&fit=crop",
  },
  {
    id: 6,
    title: "Tokyo Streets",
    category: "travel",
    image:
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&h=600&fit=crop",
  },
  {
    id: 7,
    title: "Santorini Views",
    category: "travel",
    image:
      "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&h=600&fit=crop",
  },
  {
    id: 8,
    title: "New York City",
    category: "travel",
    image:
      "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&h=600&fit=crop",
  },

  // Architecture Category
  {
    id: 9,
    title: "Modern Building",
    category: "architecture",
    image:
      "https://images.unsplash.com/photo-1486718448742-163732cd1544?w=800&h=600&fit=crop",
  },
  {
    id: 10,
    title: "Glass Facade",
    category: "architecture",
    image:
      "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?w=800&h=600&fit=crop",
  },
  {
    id: 11,
    title: "Historic Cathedral",
    category: "architecture",
    image:
      "https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=800&h=600&fit=crop",
  },
  {
    id: 12,
    title: "Spiral Staircase",
    category: "architecture",
    image:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&h=600&fit=crop",
  },

  // Food Category
  {
    id: 13,
    title: "Gourmet Burger",
    category: "food",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=600&fit=crop",
  },
  {
    id: 14,
    title: "Fresh Sushi",
    category: "food",
    image:
      "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&h=600&fit=crop",
  },
  {
    id: 15,
    title: "Italian Pizza",
    category: "food",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&h=600&fit=crop",
  },
  {
    id: 16,
    title: "Dessert Platter",
    category: "food",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&h=600&fit=crop",
  },

  // Technology Category
  {
    id: 17,
    title: "Laptop Workspace",
    category: "technology",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=600&fit=crop",
  },
  {
    id: 18,
    title: "Smartphone Tech",
    category: "technology",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&h=600&fit=crop",
  },
  {
    id: 19,
    title: "Code Editor",
    category: "technology",
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=600&fit=crop",
  },
  {
    id: 20,
    title: "Circuit Board",
    category: "technology",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=600&fit=crop",
  },

  // Additional Mixed Images
  {
    id: 21,
    title: "Autumn Leaves",
    category: "nature",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop",
  },
  {
    id: 22,
    title: "Dubai Skyline",
    category: "travel",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&h=600&fit=crop",
  },
  {
    id: 23,
    title: "Bridge Design",
    category: "architecture",
    image:
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&h=600&fit=crop",
  },
  {
    id: 24,
    title: "Coffee Art",
    category: "food",
    image:
      "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&h=600&fit=crop",
  },
];

// ===================================
// STATE MANAGEMENT
// ===================================

let currentFilter = "all";
let currentLightboxIndex = 0;
let filteredImages = [...galleryData];

// Zoom state
let currentZoom = 1;
let minZoom = 0.5;
let maxZoom = 3;
let zoomStep = 0.25;

// Pan state
let isPanning = false;
let startX = 0;
let startY = 0;
let translateX = 0;
let translateY = 0;

// ===================================
// DOM ELEMENTS
// ===================================

const galleryGrid = document.getElementById("galleryGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxTitle = document.getElementById("lightboxTitle");
const lightboxCategory = document.getElementById("lightboxCategory");
const lightboxClose = document.getElementById("lightboxClose");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");
const lightboxCounter = document.getElementById("lightboxCounter");
const loadingSpinner = document.getElementById("loadingSpinner");

// Zoom elements
const zoomInBtn = document.getElementById("zoomIn");
const zoomOutBtn = document.getElementById("zoomOut");
const zoomResetBtn = document.getElementById("zoomReset");
const zoomLevel = document.getElementById("zoomLevel");
const lightboxImageContainer = document.getElementById(
  "lightboxImageContainer",
);

// ===================================
// INITIALIZATION
// ===================================

document.addEventListener("DOMContentLoaded", () => {
  initGallery();
  initEventListeners();
});

// ===================================
// GALLERY RENDERING
// ===================================

function initGallery() {
  showLoading();

  // Simulate loading delay for smooth experience
  setTimeout(() => {
    renderGallery(galleryData);
    hideLoading();
  }, 500);
}

function renderGallery(images) {
  galleryGrid.innerHTML = "";

  images.forEach((item, index) => {
    const galleryItem = createGalleryItem(item, index);
    galleryGrid.appendChild(galleryItem);
  });

  // Add staggered animation delay
  const items = document.querySelectorAll(".gallery-item");
  items.forEach((item, index) => {
    item.style.animationDelay = `${index * 0.05}s`;
  });
}

function createGalleryItem(item, index) {
  const div = document.createElement("div");
  div.className = "gallery-item";
  div.dataset.category = item.category;
  div.dataset.index = index;

  div.innerHTML = `
        <img src="${item.image}" alt="${item.title}" class="gallery-img" loading="lazy">
        <div class="gallery-overlay">
            <h3 class="gallery-title">${item.title}</h3>
            <span class="gallery-category">${item.category}</span>
        </div>
        <div class="gallery-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.35-4.35"></path>
                <line x1="11" y1="8" x2="11" y2="14"></line>
                <line x1="8" y1="11" x2="14" y2="11"></line>
            </svg>
        </div>
    `;

  // Click event to open lightbox
  div.addEventListener("click", () => openLightbox(index));

  return div;
}

// ===================================
// FILTER FUNCTIONALITY
// ===================================

function filterGallery(category) {
  currentFilter = category;

  // Update active button
  filterButtons.forEach((btn) => {
    btn.classList.remove("active");
    if (btn.dataset.filter === category) {
      btn.classList.add("active");
    }
  });

  // Filter images
  if (category === "all") {
    filteredImages = [...galleryData];
  } else {
    filteredImages = galleryData.filter((item) => item.category === category);
  }

  // Animate filter transition
  const items = document.querySelectorAll(".gallery-item");
  items.forEach((item) => {
    item.style.animation = "none";
  });

  setTimeout(() => {
    renderGallery(filteredImages);
  }, 100);
}

// ===================================
// LIGHTBOX FUNCTIONALITY
// ===================================

function openLightbox(index) {
  currentLightboxIndex = index;
  resetZoom();
  updateLightboxContent();
  lightbox.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.remove("active");
  document.body.style.overflow = "";
  resetZoom();
}

function updateLightboxContent() {
  const currentImage = filteredImages[currentLightboxIndex];

  lightboxImg.src = currentImage.image;
  lightboxImg.alt = currentImage.title;
  lightboxTitle.textContent = currentImage.title;
  lightboxCategory.textContent = currentImage.category;
  lightboxCounter.textContent = `${currentLightboxIndex + 1} / ${filteredImages.length}`;

  // Reset zoom when changing images
  resetZoom();
}

function navigateLightbox(direction) {
  if (direction === "next") {
    currentLightboxIndex = (currentLightboxIndex + 1) % filteredImages.length;
  } else {
    currentLightboxIndex =
      (currentLightboxIndex - 1 + filteredImages.length) %
      filteredImages.length;
  }

  updateLightboxContent();
}

// ===================================
// ZOOM FUNCTIONALITY
// ===================================

function setZoom(zoom) {
  currentZoom = Math.max(minZoom, Math.min(maxZoom, zoom));
  applyTransform();
  updateZoomDisplay();
}

function zoomIn() {
  setZoom(currentZoom + zoomStep);
}

function zoomOut() {
  setZoom(currentZoom - zoomStep);
}

function resetZoom() {
  currentZoom = 1;
  translateX = 0;
  translateY = 0;
  applyTransform();
  updateZoomDisplay();
}

function applyTransform() {
  lightboxImg.style.transform = `scale(${currentZoom}) translate(${translateX}px, ${translateY}px)`;
}

function updateZoomDisplay() {
  zoomLevel.textContent = `${Math.round(currentZoom * 100)}%`;
}

// ===================================
// PAN FUNCTIONALITY
// ===================================

function startPan(clientX, clientY) {
  if (currentZoom <= 1) return;

  isPanning = true;
  startX = clientX - translateX;
  startY = clientY - translateY;
  lightboxImageContainer.classList.add("dragging");
}

function doPan(clientX, clientY) {
  if (!isPanning) return;

  translateX = clientX - startX;
  translateY = clientY - startY;
  applyTransform();
}

function endPan() {
  isPanning = false;
  lightboxImageContainer.classList.remove("dragging");
}

// ===================================
// EVENT LISTENERS
// ===================================

function initEventListeners() {
  // Filter buttons
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterGallery(btn.dataset.filter);
    });
  });

  // Lightbox controls
  lightboxClose.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", () => navigateLightbox("prev"));
  lightboxNext.addEventListener("click", () => navigateLightbox("next"));

  // Close lightbox on background click
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Zoom controls
  zoomInBtn.addEventListener("click", zoomIn);
  zoomOutBtn.addEventListener("click", zoomOut);
  zoomResetBtn.addEventListener("click", resetZoom);

  // Mouse wheel zoom
  lightboxImageContainer.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();

      const delta = e.deltaY > 0 ? -zoomStep : zoomStep;
      setZoom(currentZoom + delta);
    },
    { passive: false },
  );

  // Pan with mouse
  lightboxImageContainer.addEventListener("mousedown", (e) => {
    e.preventDefault();
    startPan(e.clientX, e.clientY);
  });

  document.addEventListener("mousemove", (e) => {
    doPan(e.clientX, e.clientY);
  });

  document.addEventListener("mouseup", endPan);

  // Pan with touch
  lightboxImageContainer.addEventListener("touchstart", (e) => {
    if (e.touches.length === 1 && currentZoom > 1) {
      startPan(e.touches[0].clientX, e.touches[0].clientY);
    }
  });

  lightboxImageContainer.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches.length === 1 && isPanning) {
        e.preventDefault();
        doPan(e.touches[0].clientX, e.touches[0].clientY);
      }
    },
    { passive: false },
  );

  lightboxImageContainer.addEventListener("touchend", endPan);

  // Pinch to zoom
  let initialDistance = 0;
  let initialZoom = 1;

  lightboxImageContainer.addEventListener("touchstart", (e) => {
    if (e.touches.length === 2) {
      e.preventDefault();
      initialDistance = getDistance(e.touches[0], e.touches[1]);
      initialZoom = currentZoom;
    }
  });

  lightboxImageContainer.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches.length === 2) {
        e.preventDefault();
        const currentDistance = getDistance(e.touches[0], e.touches[1]);
        const scale = currentDistance / initialDistance;
        setZoom(initialZoom * scale);
      }
    },
    { passive: false },
  );

  function getDistance(touch1, touch2) {
    const dx = touch1.clientX - touch2.clientX;
    const dy = touch1.clientY - touch2.clientY;
    return Math.sqrt(dx * dx + dy * dy);
  }

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("active")) return;

    switch (e.key) {
      case "Escape":
        closeLightbox();
        break;
      case "ArrowLeft":
        navigateLightbox("prev");
        break;
      case "ArrowRight":
        navigateLightbox("next");
        break;
      case "+":
      case "=":
        zoomIn();
        break;
      case "-":
      case "_":
        zoomOut();
        break;
      case "0":
        resetZoom();
        break;
    }
  });

  // Touch swipe support for mobile
  let touchStartX = 0;
  let touchEndX = 0;

  lightbox.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  });

  lightbox.addEventListener("touchend", (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  });

  function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        navigateLightbox("next");
      } else {
        navigateLightbox("prev");
      }
    }
  }
}

// ===================================
// LOADING UTILITIES
// ===================================

function showLoading() {
  loadingSpinner.classList.add("active");
}

function hideLoading() {
  loadingSpinner.classList.remove("active");
}

// ===================================
// LAZY LOADING OPTIMIZATION
// ===================================

// Intersection Observer for lazy loading
const imageObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src || img.src;
        img.classList.add("loaded");
        observer.unobserve(img);
      }
    });
  },
  {
    rootMargin: "50px",
  },
);

// Observe all gallery images
function observeImages() {
  const images = document.querySelectorAll(".gallery-img");
  images.forEach((img) => imageObserver.observe(img));
}

// Call after gallery renders
setTimeout(observeImages, 600);

// ===================================
// SMOOTH SCROLL ENHANCEMENT
// ===================================

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// ===================================
// PERFORMANCE OPTIMIZATION
// ===================================

// Debounce function for resize events
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Handle window resize
const handleResize = debounce(() => {
  // Recalculate layout if needed
  console.log("Window resized - layout adjusted");
}, 250);

window.addEventListener("resize", handleResize);

// ===================================
// CONSOLE WELCOME MESSAGE
// ===================================

console.log(
  "%c🎨 GalleryPro ",
  "background: linear-gradient(135deg, #2563eb, #7c3aed); color: white; padding: 10px 20px; font-size: 20px; font-weight: bold; border-radius: 8px;",
);
console.log(
  "%cPremium Image Gallery | Built with Vanilla JavaScript",
  "color: #94a3b8; font-size: 12px; font-style: italic;",
);
