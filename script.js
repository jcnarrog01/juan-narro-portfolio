const body = document.body;
const root = document.documentElement;
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const navLinks = document.querySelectorAll(".nav-link");
const anchorLinks = document.querySelectorAll('a[href^="#"]:not(.is-disabled)');
const disabledLinks = document.querySelectorAll(".is-disabled");
const revealItems = document.querySelectorAll(".reveal");
const sections = document.querySelectorAll("section[id]");
const progressBar = document.querySelector(".scroll-progress");
const skillTabs = document.querySelectorAll(".skill-tab");
const skillPanels = document.querySelectorAll(".skill-panel");
const projectButtons = document.querySelectorAll(".project-switch");
const projectStage = document.querySelector("#project-stage");
const stagePreviewScene = document.querySelector("#stage-preview-scene");
const tiltElements = document.querySelectorAll("[data-tilt]");
const messageField = document.querySelector("#message");
const messageCount = document.querySelector("#message-count");
const contactForm = document.querySelector("#contact-form");
const formNote = document.querySelector("#form-note");
const submitButton = contactForm ? contactForm.querySelector('button[type="submit"]') : null;
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

const stageStatus = document.querySelector("#stage-status");
const stageType = document.querySelector("#stage-type");
const stageDescription = document.querySelector("#stage-description");
const stageTech = document.querySelector("#stage-tech");
const stageHighlights = document.querySelector("#stage-highlights");
const stageLive = document.querySelector("#stage-live");
const stageRepo = document.querySelector("#stage-repo");
const stageLinkNote = document.querySelector("#stage-link-note");

function buildPreviewHeader(button) {
  return `
    <p class="preview-label" id="stage-preview-label">${button.dataset.previewLabel}</p>
    <h3 id="stage-title">${button.dataset.title}</h3>
    <div class="preview-metrics">
      <span id="stage-metric-1"></span>
      <span id="stage-metric-2"></span>
      <span id="stage-metric-3"></span>
    </div>
  `;
}

function buildShotCard({ src, alt, fallbackClass, fallbackContent, caption, extraClass = "" }) {
  return `
    <figure class="shot-card ${extraClass}">
      <div class="shot-frame">
        <img class="project-shot" src="${src}" alt="${alt}">
        <div class="shot-fallback ${fallbackClass}">
          ${fallbackContent}
        </div>
      </div>
      <figcaption>${caption}</figcaption>
    </figure>
  `;
}

function buildPreviewTemplate(button) {
  const header = buildPreviewHeader(button);
  const primaryShot = button.dataset.shotPrimary || "";
  const secondaryShot = button.dataset.shotSecondary || "";

  if (button.dataset.preview === "campus") {
    return `
      ${header}
      <div class="preview-gallery preview-gallery-campus">
        ${buildShotCard({
          src: primaryShot,
          alt: "Campus Finds homepage screenshot",
          fallbackClass: "shot-fallback-campus-main",
          fallbackContent: `
            <span class="fallback-kicker">Student Marketplace Concept</span>
            <strong>Buy, sell, and trade campus essentials.</strong>
          `,
          caption: "Homepage hero and campus-focused layout",
          extraClass: "shot-card-main theme-campus-shot"
        })}
        <div class="shot-column">
          ${buildShotCard({
            src: secondaryShot,
            alt: "Campus Finds supporting screenshot",
            fallbackClass: "shot-fallback-campus-secondary",
            fallbackContent: `
              <span class="fallback-chip">Trusted Listings</span>
              <span class="fallback-chip">Student Community</span>
              <span class="fallback-chip">Clean Navigation</span>
            `,
            caption: "Supporting page section or second screen",
            extraClass: "theme-campus-shot"
          })}
          <article class="preview-note-card">
            <span class="preview-note-label">Visual Direction</span>
            <p>Warm neutral tones, structured typography, and campus imagery that keep the concept approachable and local.</p>
          </article>
        </div>
      </div>
    `;
  }

  if (button.dataset.preview === "nevula") {
    return `
      ${header}
      <div class="preview-gallery">
        ${buildShotCard({
          src: primaryShot,
          alt: "Nevula homepage screenshot",
          fallbackClass: "shot-fallback-nevula-main",
          fallbackContent: `
            <span class="fallback-kicker">Travel-Inspired Apparel</span>
            <strong>Wear the journey. Win the destination.</strong>
          `,
          caption: "Landing page and brand-first presentation",
          extraClass: "shot-card-main"
        })}
        <div class="shot-column">
          ${buildShotCard({
            src: secondaryShot,
            alt: "Nevula supporting screenshot",
            fallbackClass: "shot-fallback-nevula-secondary",
            fallbackContent: `
              <span class="fallback-chip">Product Drops</span>
              <span class="fallback-chip">Countdown</span>
              <span class="fallback-chip">Ticket System</span>
            `,
            caption: "Products, countdown, or giveaway section"
          })}
          <article class="preview-note-card">
            <span class="preview-note-label">Visual Direction</span>
            <p>Dark editorial styling, lifestyle branding, and a stronger campaign feeling across the shopping flow.</p>
          </article>
        </div>
      </div>
    `;
  }

  return `
    ${header}
    <div class="preview-gallery">
      ${buildShotCard({
        src: primaryShot,
        alt: "ProjectFlow dashboard screenshot",
        fallbackClass: "shot-fallback-flow-main",
        fallbackContent: `
          <span class="fallback-kicker">Planning Dashboard</span>
          <strong>Tasks, budgets, and progress in one workspace.</strong>
        `,
        caption: "Main dashboard view and planning overview",
        extraClass: "shot-card-main"
      })}
      <div class="shot-column">
        ${buildShotCard({
          src: secondaryShot,
          alt: "ProjectFlow supporting screenshot",
          fallbackClass: "shot-fallback-flow-secondary",
          fallbackContent: `
            <span class="fallback-chip">Task Builder</span>
            <span class="fallback-chip">Budget View</span>
            <span class="fallback-chip">Timeline Tracking</span>
          `,
          caption: "Secondary page or detailed planning area"
        })}
        <article class="preview-note-card">
          <span class="preview-note-label">Visual Direction</span>
          <p>Structured dashboard layouts, clear project metrics, and a more system-focused interface for planning work.</p>
        </article>
      </div>
    </div>
  `;
}

body.classList.add("js-ready");

function closeNavigation() {
  body.classList.remove("nav-open");

  if (navToggle) {
    navToggle.setAttribute("aria-expanded", "false");
  }
}

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = body.classList.toggle("nav-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

anchorLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    const targetSection = document.querySelector(targetId);

    if (!targetSection) {
      return;
    }

    event.preventDefault();
    targetSection.scrollIntoView({ behavior: "smooth", block: "start" });
    closeNavigation();
  });
});

disabledLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
  });
});

document.addEventListener("click", (event) => {
  const disabledLink = event.target.closest('a[aria-disabled="true"]');

  if (disabledLink) {
    event.preventDefault();
  }
});

function updateScrollProgress() {
  if (!progressBar) {
    return;
  }

  const scrollTop = window.scrollY;
  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

  progressBar.style.width = `${progress}%`;
}

function setActiveSkill(panelName) {
  skillTabs.forEach((tab) => {
    const isActive = tab.dataset.panel === panelName;
    tab.classList.toggle("is-active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
    tab.tabIndex = isActive ? 0 : -1;
  });

  skillPanels.forEach((panel) => {
    const isActive = panel.id === `panel-${panelName}`;
    panel.classList.toggle("is-active", isActive);
    panel.hidden = !isActive;
  });
}

if (skillTabs.length && skillPanels.length) {
  skillTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      setActiveSkill(tab.dataset.panel);
    });
  });

  const activeTab = document.querySelector(".skill-tab.is-active");
  setActiveSkill(activeTab ? activeTab.dataset.panel : "technical");
}

function setLinkState(linkElement, href, isDisabled) {
  if (!linkElement) {
    return;
  }

  if (isDisabled) {
    linkElement.href = "#";
    linkElement.classList.add("is-disabled");
    linkElement.setAttribute("aria-disabled", "true");
    linkElement.removeAttribute("target");
    linkElement.removeAttribute("rel");
    return;
  }

  linkElement.href = href;
  linkElement.classList.remove("is-disabled");
  linkElement.removeAttribute("aria-disabled");
  linkElement.setAttribute("target", "_blank");
  linkElement.setAttribute("rel", "noreferrer");
}

function fillList(container, items) {
  if (!container) {
    return;
  }

  container.innerHTML = "";

  items.forEach((item) => {
    const element = document.createElement(container.tagName === "UL" ? "li" : "span");
    element.textContent = item;
    container.appendChild(element);
  });
}

function hydrateProjectShots(scope = document) {
  const shotCards = scope.querySelectorAll(".shot-card");

  shotCards.forEach((card) => {
    const image = card.querySelector(".project-shot");

    if (!image) {
      return;
    }

    const markLoaded = () => {
      card.classList.add("is-loaded");
      card.classList.remove("is-missing");
    };

    const markMissing = () => {
      card.classList.add("is-missing");
      card.classList.remove("is-loaded");
    };

    if (image.complete) {
      if (image.naturalWidth > 0) {
        markLoaded();
      } else {
        markMissing();
      }

      return;
    }

    image.addEventListener("load", markLoaded, { once: true });
    image.addEventListener("error", markMissing, { once: true });
  });
}

function refreshStageReferences() {
  return {
    previewLabel: document.querySelector("#stage-preview-label"),
    title: document.querySelector("#stage-title"),
    metrics: [
      document.querySelector("#stage-metric-1"),
      document.querySelector("#stage-metric-2"),
      document.querySelector("#stage-metric-3")
    ]
  };
}

function updateProjectStage(button) {
  const themeClasses = ["theme-campus", "theme-nevula", "theme-projectflow"];
  const techItems = button.dataset.tech.split("|").filter(Boolean);
  const highlightItems = button.dataset.highlights.split("|").filter(Boolean);
  const metricItems = button.dataset.metrics.split("|").filter(Boolean);
  const isLiveDisabled = button.dataset.liveDisabled === "true";
  const isRepoDisabled = button.dataset.repoDisabled === "true";

  projectButtons.forEach((projectButton) => {
    const isActive = projectButton === button;
    projectButton.classList.toggle("is-active", isActive);
    projectButton.setAttribute("aria-pressed", String(isActive));
  });

  if (projectStage) {
    projectStage.classList.remove(...themeClasses);
    projectStage.classList.add(button.dataset.theme);
  }

  if (stagePreviewScene) {
    stagePreviewScene.innerHTML = buildPreviewTemplate(button);
    hydrateProjectShots(stagePreviewScene);
  }

  const stageRefs = refreshStageReferences();

  stageStatus.textContent = button.dataset.status;
  stageType.textContent = button.dataset.type;
  stageRefs.previewLabel.textContent = button.dataset.previewLabel;
  stageRefs.title.textContent = button.dataset.title;
  stageDescription.textContent = button.dataset.description;

  fillList(stageTech, techItems);
  fillList(stageHighlights, highlightItems);

  stageRefs.metrics.forEach((metric, index) => {
    if (metric) {
      metric.textContent = metricItems[index] || "";
    }
  });

  setLinkState(stageLive, button.dataset.live, isLiveDisabled);
  setLinkState(stageRepo, button.dataset.repo, isRepoDisabled);

  if (stageLinkNote) {
    stageLinkNote.textContent = button.dataset.linkNote || "";
  }
}

if (projectButtons.length) {
  projectButtons.forEach((button) => {
    button.addEventListener("click", () => {
      updateProjectStage(button);
    });

    button.addEventListener("focus", () => {
      updateProjectStage(button);
    });
  });

  const activeProject = document.querySelector(".project-switch.is-active");
  updateProjectStage(activeProject || projectButtons[0]);
}

function handlePointerMove(event) {
  if (!finePointer.matches || prefersReducedMotion.matches) {
    return;
  }

  root.style.setProperty("--pointer-x", `${event.clientX}px`);
  root.style.setProperty("--pointer-y", `${event.clientY}px`);
}

if (finePointer.matches && !prefersReducedMotion.matches) {
  window.addEventListener("pointermove", handlePointerMove);

  tiltElements.forEach((element) => {
    element.addEventListener("pointermove", (event) => {
      const rect = element.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * 8;
      const rotateX = (0.5 - y) * 8;

      element.style.setProperty("--rotate-x", `${rotateX}deg`);
      element.style.setProperty("--rotate-y", `${rotateY}deg`);
    });

    element.addEventListener("pointerleave", () => {
      element.style.setProperty("--rotate-x", "0deg");
      element.style.setProperty("--rotate-y", "0deg");
    });
  });
}

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      const activeId = entry.target.id;

      navLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${activeId}`;
        link.classList.toggle("is-active", isActive);

        if (isActive) {
          link.setAttribute("aria-current", "page");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    });
  },
  {
    threshold: 0.45,
    rootMargin: "-15% 0px -35% 0px"
  }
);

sections.forEach((section) => {
  sectionObserver.observe(section);
});

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.18,
    rootMargin: "0px 0px -40px 0px"
  }
);

revealItems.forEach((item) => {
  revealObserver.observe(item);
});

if (messageField && messageCount) {
  const updateCount = () => {
    messageCount.textContent = `${messageField.value.length} / 250`;
  };

  messageField.addEventListener("input", updateCount);
  updateCount();
}

function getEnglishValidationMessage(field) {
  if (!field.validity) {
    return "";
  }

  if (field.validity.valueMissing) {
    if (field.name === "name") {
      return "Please enter your name.";
    }

    if (field.name === "email") {
      return "Please enter your email address.";
    }

    if (field.name === "message") {
      return "Please enter your message.";
    }

    return "Please fill out this field.";
  }

  if (field.validity.typeMismatch && field.type === "email") {
    return "Please enter a valid email address.";
  }

  if (field.validity.tooLong && field.name === "message") {
    return "Your message must be 250 characters or fewer.";
  }

  return "";
}

function updateFormNote(message, state = "") {
  if (!formNote) {
    return;
  }

  formNote.textContent = message;
  formNote.className = "form-note";

  if (state) {
    formNote.classList.add(`is-${state}`);
  }
}

function updateSubmitState(isSubmitting) {
  if (!contactForm || !submitButton) {
    return;
  }

  contactForm.setAttribute("aria-busy", String(isSubmitting));
  submitButton.disabled = isSubmitting;
  submitButton.textContent = isSubmitting ? "Sending..." : "Send Message";
}

function buildContactPayload(form) {
  const payload = new URLSearchParams();
  const formData = new FormData(form);

  Array.from(formData.entries()).forEach(([key, value]) => {
    payload.append(key, typeof value === "string" ? value.trim() : value);
  });

  return payload;
}

async function submitContactForm(form) {
  const endpoint = form.dataset.endpoint;

  if (!endpoint) {
    throw new Error("The contact form endpoint is missing.");
  }

  const response = await fetch(endpoint, {
    method: "POST",
    body: buildContactPayload(form),
    redirect: "follow"
  });

  const responseText = await response.text();
  let responseData = null;

  try {
    responseData = JSON.parse(responseText);
  } catch (error) {
    responseData = null;
  }

  if (!response.ok) {
    throw new Error("The message could not be sent.");
  }

  if (!responseData || responseData.status !== "success") {
    throw new Error(responseData?.message || "The message could not be stored.");
  }

  return responseData;
}

if (contactForm) {
  const formFields = contactForm.querySelectorAll("input, textarea");

  formFields.forEach((field) => {
    field.addEventListener("invalid", () => {
      field.setCustomValidity(getEnglishValidationMessage(field));
    });

    field.addEventListener("input", () => {
      field.setCustomValidity("");

      if (!field.validity.valid) {
        field.setCustomValidity(getEnglishValidationMessage(field));
      }
    });
  });
}

if (contactForm && formNote) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      updateFormNote("Please complete your name, email, and message before sending.", "error");
      contactForm.reportValidity();
      return;
    }

    const nameInput = contactForm.querySelector("#name");
    const firstName = nameInput.value.trim().split(" ")[0];
    updateSubmitState(true);
    updateFormNote("Sending your message...", "success");

    try {
      await submitContactForm(contactForm);
      updateFormNote(`Thanks, ${firstName}. Your message was sent successfully.`, "success");
      contactForm.reset();

      if (messageCount) {
        messageCount.textContent = "0 / 250";
      }
    } catch (error) {
      updateFormNote(
        "Something went wrong while sending your message. Please try again or email me directly.",
        "error"
      );
    } finally {
      updateSubmitState(false);
    }
  });
}

window.addEventListener("scroll", updateScrollProgress, { passive: true });
window.addEventListener("resize", () => {
  if (window.innerWidth > 860) {
    closeNavigation();
  }
});

updateScrollProgress();
