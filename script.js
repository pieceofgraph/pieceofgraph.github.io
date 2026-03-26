const panelTriggers = document.querySelectorAll(".panel-trigger");
const contentBody = document.querySelector("#content-body");
const projectsTemplate = document.querySelector("#projects-template");
const hoverPreview = document.querySelector("#panel-hover-preview");
const hoverImage = document.querySelector("#panel-hover-image");

const projectItems = {
  taeneung: {
    title: "Taeneung Culture Center",
    category: "Exhibition Identity",
    image: "./images/project_1.jpg",
    description:
      "A spatial identity system for a culture center, combining restrained typography, signage rhythm, and a soft material palette.",
  },
  casawabi: {
    title: "Casa Wabi Residency",
    category: "Editorial Web",
    image: "./images/project_2.jpg",
    description:
      "A quiet digital experience centered on image pacing, editorial cropping, and a minimal navigation structure.",
  },
  clark: {
    title: "Clark Art Institute",
    category: "Archive System",
    image: "./images/project_3.jpg",
    description:
      "A modular archive direction for exhibitions, publications, and institutional communications across print and screen.",
  },
  aurora: {
    title: "Aurora Museum",
    category: "Campaign Visuals",
    image: "./images/project_4.jpg",
    description:
      "A campaign language built from large-format type, restrained grids, and atmospheric still-life imagery.",
  },
  hansol: {
    title: "Hansol Museum",
    category: "Environmental Graphics",
    image: "./images/project_1.jpg",
    description:
      "Wayfinding and exhibition support graphics designed to sit quietly within a strong architectural environment.",
  },
  bonte: {
    title: "Bonte Museum",
    category: "Digital Showcase",
    image: "./images/project_2.jpg",
    description:
      "An online portfolio layer for institutional storytelling, pairing immersive imagery with compact project narratives.",
  },
  akita: {
    title: "Akita Museum of Art",
    category: "Publication Direction",
    image: "./images/project_3.jpg",
    description:
      "A publication concept focusing on pacing, contrast, and an understated relationship between text and image.",
  },
  asia: {
    title: "Asia University Museum of Arts",
    category: "Museum Platform",
    image: "./images/project_4.jpg",
    description:
      "A museum platform proposal designed around clarity, discoverability, and large editorial moments.",
  },
  centro: {
    title: "Centro Roberto Garza Sada",
    category: "Institutional Identity",
    image: "./images/project_1.jpg",
    description:
      "A refined institutional identity concept balancing rigorous structure with light, image-driven compositions.",
  },
};

const panelItems = {
  studio: {
    title: "studio",
    image: "../pop_studio.png",
    body: [
      "POP Studio is a visual practice focused on refined identities, spatial narratives, printed matter, and digital presentation.",
      "We shape calm but memorable systems that let images, materials, and pacing speak with clarity.",
    ],
  },
  contact: {
    title: "contact",
    body: ["Open for selected commissions and collaborations.", "hello@pop-studio.kr"],
  },
  archive: {
    title: "archive",
    body: ["Collected references, exhibitions, and project fragments."],
  },
  journal: {
    title: "journal",
    body: ["Notes on process, material, and visual research."],
  },
  notes: {
    title: "notes",
    body: ["Loose observations, captions, and short-form records."],
  },
};

const mobileMediaQuery = window.matchMedia("(max-width: 900px)");
let mobileInlinePanel = null;
let mobileOpenPanelName = null;

const isMobileView = () => mobileMediaQuery.matches;

const setActiveTrigger = (panelName) => {
  panelTriggers.forEach((trigger) => {
    trigger.classList.toggle("is-active", trigger.dataset.panel === panelName);
  });
};

const clearActiveTrigger = () => {
  panelTriggers.forEach((trigger) => trigger.classList.remove("is-active"));
};

const getProjectDetailMarkup = (projectKey, includeBack = true) => {
  const project = projectItems[projectKey];

  if (!project) {
    return "";
  }

  return `
    <div class="panel-section">
      ${includeBack ? '<button class="panel-back" type="button">Back</button>' : ""}
      <div class="panel-body">
        <p class="panel-category">${project.category}</p>
        <h2 class="panel-title">${project.title}</h2>
        <div class="panel-image-wrap">
          <img class="panel-image" src="${project.image}" alt="${project.title} preview" />
        </div>
        <p class="panel-description">${project.description}</p>
      </div>
    </div>
  `;
};

const getInfoPanelMarkup = (panelName) => {
  const panel = panelItems[panelName];

  if (!panel) {
    return "";
  }

  const imageMarkup = panel.image
    ? `
      <div class="panel-image-wrap">
        <img class="panel-image" src="${panel.image}" alt="${panel.title} preview" />
      </div>
    `
    : "";

  const bodyMarkup = panel.body.map((paragraph) => `<p>${paragraph}</p>`).join("");

  return `
    <div class="panel-section">
      <div class="panel-body">
        <p class="panel-category">${panel.title}</p>
        ${imageMarkup}
        <div class="panel-copy">${bodyMarkup}</div>
      </div>
    </div>
  `;
};

const hideHoverPreview = () => {
  hoverPreview?.classList.remove("is-visible");
};

const bindDesktopProjectList = () => {
  if (!contentBody) {
    return;
  }

  const moveHoverPreview = (event) => {
    if (!hoverPreview) {
      return;
    }

    const contentRect = contentBody.getBoundingClientRect();
    const x = event.clientX - contentRect.left + 14;
    const y = event.clientY - contentRect.top - 8;
    hoverPreview.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  contentBody.querySelectorAll(".panel-project-trigger").forEach((button) => {
    button.addEventListener("mouseenter", (event) => {
      if (!hoverPreview || !hoverImage) {
        return;
      }

      hoverImage.src = button.dataset.preview || "./images/project_1.jpg";
      hoverPreview.classList.add("is-visible");
      moveHoverPreview(event);
    });

    button.addEventListener("mousemove", moveHoverPreview);
    button.addEventListener("mouseleave", hideHoverPreview);
    button.addEventListener("click", () => {
      hideHoverPreview();
      renderProjectDetailDesktop(button.dataset.project);
    });
  });
};

const renderHome = () => {
  if (!contentBody) {
    return;
  }

  contentBody.innerHTML = `
    <div class="hero-media">
      <img class="hero-image" src="./images/main.png" alt="Main visual" />
    </div>
  `;
  clearActiveTrigger();
};

const renderProjectDetailDesktop = (projectKey) => {
  if (!contentBody) {
    return;
  }

  contentBody.innerHTML = getProjectDetailMarkup(projectKey, true);
  contentBody.querySelector(".panel-back")?.addEventListener("click", renderProjectsDesktop);
};

const renderProjectsDesktop = () => {
  if (!contentBody || !projectsTemplate) {
    return;
  }

  contentBody.innerHTML = "";
  contentBody.append(projectsTemplate.content.cloneNode(true));
  bindDesktopProjectList();
};

const renderInfoPanelDesktop = (panelName) => {
  if (!contentBody) {
    return;
  }

  contentBody.innerHTML = getInfoPanelMarkup(panelName);
};

const removeMobileInlinePanel = () => {
  mobileInlinePanel?.remove();
  mobileInlinePanel = null;
  mobileOpenPanelName = null;
};

const createMobileInlinePanel = (trigger) => {
  removeMobileInlinePanel();

  const panel = document.createElement("div");
  panel.className = "mobile-inline-panel";
  trigger.parentElement?.insertAdjacentElement("afterend", panel);
  mobileInlinePanel = panel;
  return panel;
};

const renderProjectDetailMobile = (projectKey, panel) => {
  if (!panel) {
    return;
  }

  panel.innerHTML = getProjectDetailMarkup(projectKey, true);
  panel.querySelector(".panel-back")?.addEventListener("click", () => {
    renderProjectsMobile(panel);
  });
};

const renderProjectsMobile = (panel) => {
  if (!panel || !projectsTemplate) {
    return;
  }

  panel.innerHTML = "";
  panel.append(projectsTemplate.content.cloneNode(true));

  panel.querySelectorAll(".panel-project-trigger").forEach((button) => {
    button.addEventListener("click", () => {
      renderProjectDetailMobile(button.dataset.project, panel);
    });
  });
};

const renderInfoPanelMobile = (panelName, panel) => {
  if (!panel) {
    return;
  }

  panel.innerHTML = getInfoPanelMarkup(panelName);
};

const handlePanelTrigger = (trigger) => {
  const panelName = trigger.dataset.panel;

  setActiveTrigger(panelName);

  if (isMobileView()) {
    if (mobileOpenPanelName === panelName) {
      removeMobileInlinePanel();
      clearActiveTrigger();
      return;
    }

    const panel = createMobileInlinePanel(trigger);
    mobileOpenPanelName = panelName;

    if (panelName === "work") {
      renderProjectsMobile(panel);
      return;
    }

    renderInfoPanelMobile(panelName, panel);
    return;
  }

  removeMobileInlinePanel();

  if (panelName === "work") {
    renderProjectsDesktop();
    return;
  }

  renderInfoPanelDesktop(panelName);
};

panelTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => {
    handlePanelTrigger(trigger);
  });
});

mobileMediaQuery.addEventListener("change", () => {
  removeMobileInlinePanel();
  hideHoverPreview();

  if (isMobileView()) {
    renderHome();
    return;
  }

  renderHome();
});

renderHome();
