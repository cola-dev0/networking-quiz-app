/**
 * Main homepage controller for the Networking Quiz App.
 * Handles rendering the quiz category cards, mobile navigation,
 * header scroll styling, and user feedback notifications.
 */

// Keep a reference to the active toast timer so rapid clicks reset it cleanly.
let toastTimerId = null;

/**
 * Dynamically creates and injects the quiz category cards into the grid.
 * Using data from js/categories.js avoids repeating card markup in HTML.
 */
function renderCategoryCards() {
  const grid = document.getElementById("categories-grid");
  if (!grid || typeof QUIZ_CATEGORIES === "undefined") {
    return;
  }

  // Build all cards inside a DocumentFragment for a single, fast DOM update.
  const fragment = document.createDocumentFragment();

  QUIZ_CATEGORIES.forEach((category) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "category-card";
    card.dataset.categoryId = category.id;
    card.dataset.accent = category.accent;
    card.setAttribute("aria-label", `Select ${category.title} quiz category`);

    const topicChips = category.topics
      .map((topic) => `<span class="topic-chip">${topic}</span>`)
      .join("");

    const questionCount =
      typeof QUIZ_QUESTIONS !== "undefined" &&
      Array.isArray(QUIZ_QUESTIONS[category.id])
        ? QUIZ_QUESTIONS[category.id].length
        : 0;
    const metaLabel =
      questionCount > 0 ? `${questionCount} questions` : "Coming soon";
    const metaClass =
      questionCount > 0 ? "category-meta is-ready" : "category-meta";
    const ctaLabel = questionCount > 0 ? "Start Quiz" : "Preview";

    card.innerHTML = `
      <div class="category-card-header">
        <div class="category-icon">${category.icon}</div>
        <span class="category-level">${category.level}</span>
      </div>
      <h3 class="category-title">${category.title}</h3>
      <p class="category-description">${category.description}</p>
      <div class="category-topics">${topicChips}</div>
      <div class="category-footer">
        <span class="${metaClass}">${metaLabel}</span>
        <span class="category-cta">
          ${ctaLabel}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </span>
      </div>
    `;

    card.addEventListener("click", () => handleCategorySelect(category));
    fragment.appendChild(card);
  });

  grid.appendChild(fragment);
}

/**
 * Handles clicking on a category card.
 * Launches the interactive quiz when questions exist for that category,
 * or shows a friendly notification for categories coming in a later step.
 */
function handleCategorySelect(category) {
  if (typeof startQuiz === "function" && startQuiz(category)) {
    hideToast();
    return;
  }

  showToast(
    `${category.title} coming soon`,
    "Try Networking Fundamentals now — this category's questions will be added next."
  );
}

/**
 * Shows a non-blocking notification toast at the bottom-right of the screen.
 */
function showToast(title, message) {
  const toast = document.getElementById("toast");
  const titleEl = document.getElementById("toast-title");
  const messageEl = document.getElementById("toast-message");

  if (!toast || !titleEl || !messageEl) {
    return;
  }

  titleEl.textContent = title;
  messageEl.textContent = message;
  toast.classList.add("is-visible");

  // Clear any previous timeout before starting a new auto-hide countdown.
  if (toastTimerId) {
    window.clearTimeout(toastTimerId);
  }

  toastTimerId = window.setTimeout(() => {
    hideToast();
  }, 4200);
}

/**
 * Hides the toast notification and cancels any pending hide timer.
 */
function hideToast() {
  const toast = document.getElementById("toast");
  if (!toast) {
    return;
  }

  toast.classList.remove("is-visible");
  if (toastTimerId) {
    window.clearTimeout(toastTimerId);
    toastTimerId = null;
  }
}

/**
 * Sets up the responsive mobile navigation toggle button.
 */
function initMobileMenu() {
  const toggleBtn = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");

  if (!toggleBtn || !navLinks) {
    return;
  }

  const closeMenu = () => {
    navLinks.classList.remove("is-open");
    toggleBtn.setAttribute("aria-expanded", "false");
    toggleBtn.setAttribute("aria-label", "Open navigation menu");
  };

  toggleBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    toggleBtn.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  });

  // Return to the homepage view if a header or footer link is clicked during a quiz.
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", () => {
      if (typeof setActiveView === "function") {
        setActiveView("home");
      }
    });
  });

  // Close the drawer after clicking a navigation link on small screens.
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Close the menu when pressing Escape for better keyboard usability.
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navLinks.classList.contains("is-open")) {
      closeMenu();
    }
  });
}

/**
 * Adds a subtle border and denser backdrop to the sticky header
 * once the user scrolls down the page.
 */
function initHeaderScrollEffect() {
  const header = document.getElementById("site-header");
  if (!header) {
    return;
  }

  const updateHeaderState = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });
}

/**
 * Initializes the current year in the footer and binds the toast close button.
 */
function initMiscUI() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const closeToastBtn = document.getElementById("toast-close");
  if (closeToastBtn) {
    closeToastBtn.addEventListener("click", hideToast);
  }
}

/**
 * Entry point: run all homepage initialization functions once the DOM is ready.
 */
function initApp() {
  renderCategoryCards();
  initMobileMenu();
  initHeaderScrollEffect();
  initMiscUI();
}

document.addEventListener("DOMContentLoaded", initApp);
