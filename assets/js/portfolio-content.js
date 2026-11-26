(function () {
  "use strict";

  const INITIAL_PROJECT_COUNT = 2;

  function linkedInPostHtml(post) {
    const image = post.image
      ? `<div class="linkedin-post-image"><img src="${post.image}" alt="${post.imageAlt || post.title}" loading="lazy"></div>`
      : "";
    const tags = (post.tags || [])
      .map(function (tag) {
        return `<span class="linkedin-post-topic">${tag}</span>`;
      }).join("");

    return `
      <div class="col-lg-4 col-md-6 linkedin-post-column">
        <article class="linkedin-post-card">
          <div class="linkedin-post-meta">
            <span class="linkedin-post-brand"><i class="bi bi-linkedin" aria-hidden="true"></i> LinkedIn</span>
            <span class="linkedin-post-date">${post.date}</span>
          </div>
          ${image}
          <h3 class="linkedin-post-title">${post.title}</h3>
          <p class="linkedin-post-excerpt">${post.excerpt}</p>
          <div class="linkedin-post-topics">${tags}</div>
          <a class="linkedin-post-link" href="${post.url}" target="_blank" rel="noopener noreferrer">
            View on LinkedIn <i class="bi bi-arrow-up-right" aria-hidden="true"></i>
          </a>
        </article>
      </div>`;
  }

  function skillHtml(skill) {
    const items = skill.items.map(function (item) {
      return `<span class="skill-chip">${item}</span>`;
    }).join("");

    return `
      <div class="col-lg-6">
        <article class="skill-card">
          <h3>${skill.category}</h3>
          <div class="skill-chip-list">${items}</div>
        </article>
      </div>`;
  }

  function projectHtml(project, index) {
    const projectLink = project.link
      ? `<a href="${project.link}" title="${project.linkTitle || "View project"}" class="project-link" target="_blank" rel="noopener noreferrer">${project.linkTitle || "View project"} <i class="bi bi-arrow-up-right"></i></a>`
      : "";
    const technologies = (project.technologies || [])
      .map(function (technology) {
        return `<span class="project-tag">${technology}</span>`;
      }).join("");
    const images = project.images || [project.image];
    const galleryId = `project-gallery-${project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
    const gallery = images.map(function (image, index) {
      const hidden = index > 0 ? ' class="project-gallery-extra"' : "";
      const tooltip = project.tooltip || `View ${project.title} screenshot`;
      return `<a href="${image}" class="glightbox project-preview" data-gallery="${galleryId}" title="${tooltip}"${hidden}><img src="${image}" class="img-fluid" alt="${project.title} screenshot ${index + 1}" loading="lazy"></a>`;
    }).join("");

    return `
      <div class="col-lg-6 project-card-column"${index >= INITIAL_PROJECT_COUNT ? " hidden" : ""}>
        <article class="project-card">
          <div class="project-image">
            ${gallery}
            <span class="project-category">${project.category}</span>
            ${images.length > 1 ? `<span class="project-image-hint" aria-hidden="true"><i class="bi bi-images"></i> ${images.length} screenshots</span>` : ""}
          </div>
          <div class="project-body">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="project-tags">${technologies}</div>
            ${projectLink}
          </div>
        </article>
      </div>`;
  }

  function certificationHtml(certification) {
    const preview = certification.previewImage
      ? `<img src="${certification.previewImage}" alt="${certification.title} certificate preview" loading="lazy">`
      : '<div class="certification-preview-placeholder" aria-hidden="true"><i class="bi bi-award"></i></div>';
    const skills = (certification.skills || [])
      .map(function (skill) {
        return `<span class="certification-skill">${skill}</span>`;
      }).join("");
    const verifyLink = certification.verificationUrl
      ? `<a href="${certification.verificationUrl}" class="project-link" target="_blank" rel="noopener noreferrer">Verify credential <i class="bi bi-arrow-up-right"></i></a>`
      : "";

    return `
      <div class="col-lg-6 certification-card-column">
        <article class="project-card certification-card">
          <div class="certification-preview">
            ${preview}
            <span class="certification-category">${certification.category}</span>
            <span class="certification-issuer">${certification.issuer}${certification.date ? ` · ${certification.date}` : ""}</span>
          </div>
          <div class="project-body certification-body">
            <h3>${certification.title}</h3>
            <p>${certification.description}</p>
            <div class="project-tags">${skills}</div>
            ${verifyLink}
          </div>
        </article>
      </div>`;
  }

  function researchPaperHtml(paper) {
    const preview = paper.previewImage
      ? `<img src="${paper.previewImage}" alt="${paper.title} paper preview" loading="lazy">`
      : '<div class="certification-preview-placeholder" aria-hidden="true"><i class="bi bi-journal-richtext"></i></div>';
    const keywords = (paper.keywords || [])
      .map(function (keyword) {
        return `<span class="certification-skill">${keyword}</span>`;
      }).join("");
    const publication = [paper.venue, paper.date].filter(Boolean).join(" · ");
    const paperLink = paper.paperUrl
      ? `<a href="${paper.paperUrl}" class="project-link" target="_blank" rel="noopener noreferrer">Read paper <i class="bi bi-arrow-up-right"></i></a>`
      : "";
    const authors = paper.authors
      ? `<p class="research-paper-authors">${paper.authors}</p>`
      : "";

    return `
      <div class="col-lg-6 research-paper-card-column">
        <article class="project-card certification-card research-paper-card">
          <div class="certification-preview">
            ${preview}
            <span class="certification-category">${paper.category || "RESEARCH PAPER"}</span>
            ${publication ? `<span class="certification-issuer">${publication}</span>` : ""}
          </div>
          <div class="project-body certification-body">
            <h3>${paper.title}</h3>
            <p>${paper.description}</p>
            ${authors}
            <div class="project-tags">${keywords}</div>
            ${paperLink}
          </div>
        </article>
      </div>`;
  }

  function resumeProjectHtml(project) {
    const link = project.link
      ? `<p><a href="${project.link}" target="_blank" rel="noopener noreferrer">${project.linkTitle || "View project"} <i class="bi bi-box-arrow-up-right"></i></a></p>`
      : "";

    return `
      <div class="resume-item">
        <h4>${project.category}</h4>
        <h5>${project.title}</h5>
        <p><em>${project.description}</em></p>
        ${link}
      </div>`;
  }

  async function renderPortfolioContent() {
    const currentYear = document.querySelector("#current-year");
    if (currentYear) {
      currentYear.textContent = new Date().getFullYear();
    }

    const skillsContainer = document.querySelector("#skills-content");
    const portfolioContainer = document.querySelector("#portfolio-container");
    const linkedInPostsContainer = document.querySelector("#linkedin-posts-grid");
    const toggleProjectsButton = document.querySelector("#toggle-projects");
    const portfolioHeading = document.querySelector("#portfolio-heading");
    const portfolioDescription = document.querySelector("#portfolio-description");
    const portfolioPanel = document.querySelector("#portfolio-panel");
    const portfolioTabs = document.querySelectorAll(".portfolio-tab");
    const projectsCount = document.querySelector("#projects-count");
    const certificationsCount = document.querySelector("#certifications-count");
    const researchPapersCount = document.querySelector("#research-papers-count");
    const resumeProjectsContainer = document.querySelector("#resume-projects");
    const resumeDownload = document.querySelectorAll("#resume-download, #hero-resume");

    if (skillsContainer) {
      skillsContainer.innerHTML = '<div class="col-12 content-loading" role="status">Loading skills…</div>';
    }

    if (portfolioContainer) {
      portfolioContainer.innerHTML = '<div class="col-12 content-loading" role="status">Loading projects…</div>';
    }

    if (linkedInPostsContainer) {
      linkedInPostsContainer.innerHTML = '<div class="col-12 content-loading" role="status">Loading LinkedIn posts…</div>';
    }

    try {
      async function loadJson(path) {
        const response = await fetch(path);
        if (!response.ok) {
          throw new Error(`Could not load ${path}`);
        }
        return response.json();
      }

      const [siteSettings, skills, projects, certifications, researchPapers, linkedInPosts] = await Promise.all([
        loadJson("assets/data/site-settings.json"),
        loadJson("assets/data/skills.json"),
        loadJson("assets/data/projects.json"),
        loadJson("assets/data/certifications.json"),
        loadJson("assets/data/research-papers.json"),
        loadJson("assets/data/linkedin-posts.json")
      ]);

      if (skillsContainer) {
        skillsContainer.innerHTML = skills.map(skillHtml).join("");
      }

      if (linkedInPostsContainer) {
        linkedInPostsContainer.innerHTML = linkedInPosts.length
          ? linkedInPosts.map(linkedInPostHtml).join("")
          : '<div class="col-12"><p class="linkedin-posts-empty">Featured LinkedIn posts will appear here soon.</p></div>';
      }

      if (portfolioContainer) {
        let activeView = "projects";
        let transitionTimeout;

        function renderPortfolio(view) {
          activeView = view;
          const isProjects = view === "projects";
          const isCertifications = view === "certifications";
          const isResearchPapers = view === "research-papers";
          portfolioContainer.classList.add("portfolio-content-changing");
          portfolioContainer.setAttribute("aria-busy", "true");
          portfolioTabs.forEach(function (tab) {
            const selected = tab.dataset.portfolioView === view;
            tab.classList.toggle("is-active", selected);
            tab.setAttribute("aria-selected", String(selected));
            tab.tabIndex = selected ? 0 : -1;
          });
          if (portfolioHeading) {
            portfolioHeading.textContent = isProjects ? "Selected Projects"
              : isCertifications ? "Certifications & Courses"
                : "Research Papers";
          }
          if (portfolioDescription) {
            portfolioDescription.textContent = isProjects
              ? "A selection of projects where I’ve explored data engineering, machine learning, analytics, and web development."
              : isCertifications
                ? "Courses and credentials that support my work across data, analytics, and cloud technologies."
                : "Research and publications exploring data, analytics, and technology.";
          }
          if (portfolioPanel) {
            portfolioPanel.setAttribute("aria-labelledby", isProjects ? "projects-tab"
              : isCertifications ? "certifications-tab"
                : "research-papers-tab");
          }
          if (toggleProjectsButton) {
            toggleProjectsButton.hidden = !isProjects || projects.length <= INITIAL_PROJECT_COUNT;
            toggleProjectsButton.setAttribute("aria-expanded", "false");
            const toggleLabel = toggleProjectsButton.querySelector("span");
            const toggleIcon = toggleProjectsButton.querySelector("i");
            toggleLabel.textContent = "View more projects";
            toggleIcon.classList.remove("bi-arrow-up");
            toggleIcon.classList.add("bi-arrow-down");
          }

          window.clearTimeout(transitionTimeout);
          transitionTimeout = window.setTimeout(function () {
            portfolioContainer.innerHTML = isProjects
              ? projects.map(projectHtml).join("")
              : isCertifications
                ? certifications.length
                  ? certifications.map(certificationHtml).join("")
                  : '<div class="col-12 certification-empty-state">Certifications and courses will appear here soon.</div>'
                : researchPapers.length
                  ? researchPapers.map(researchPaperHtml).join("")
                  : '<div class="col-12 certification-empty-state">Research papers will appear here soon.</div>';
            portfolioContainer.classList.remove("portfolio-content-changing");
            portfolioContainer.removeAttribute("aria-busy");

            if (isProjects && window.GLightbox) {
              window.GLightbox({
                selector: ".project-preview",
                loop: true,
                zoomable: true
              });
            }
          }, 120);
        }

        if (projectsCount) {
          projectsCount.textContent = projects.length;
        }
        if (certificationsCount) {
          certificationsCount.textContent = certifications.length;
        }
        if (researchPapersCount) {
          researchPapersCount.textContent = researchPapers.length;
        }
        portfolioTabs.forEach(function (tab, index) {
          tab.addEventListener("click", function () {
            renderPortfolio(tab.dataset.portfolioView);
          });
          tab.addEventListener("keydown", function (event) {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight" && event.key !== "Home" && event.key !== "End") {
              return;
            }
            event.preventDefault();
            const nextIndex = event.key === "Home" ? 0
              : event.key === "End" ? portfolioTabs.length - 1
                : (index + (event.key === "ArrowRight" ? 1 : -1) + portfolioTabs.length) % portfolioTabs.length;
            portfolioTabs[nextIndex].focus();
            renderPortfolio(portfolioTabs[nextIndex].dataset.portfolioView);
          });
        });
        renderPortfolio(activeView);
      }

      if (toggleProjectsButton && portfolioContainer) {
        const toggleLabel = toggleProjectsButton.querySelector("span");
        const toggleIcon = toggleProjectsButton.querySelector("i");
        toggleProjectsButton.hidden = projects.length <= INITIAL_PROJECT_COUNT;
        toggleProjectsButton.addEventListener("click", function () {
          const expanded = toggleProjectsButton.getAttribute("aria-expanded") !== "true";
          portfolioContainer.querySelectorAll(".project-card-column").forEach(function (card, index) {
            if (index >= INITIAL_PROJECT_COUNT) {
              card.hidden = !expanded;
            }
          });
          toggleProjectsButton.setAttribute("aria-expanded", String(expanded));
          toggleLabel.textContent = expanded ? "View less projects" : "View more projects";
          toggleIcon.classList.toggle("bi-arrow-up", expanded);
          toggleIcon.classList.toggle("bi-arrow-down", !expanded);
        });
      }

      if (resumeProjectsContainer) {
        resumeProjectsContainer.innerHTML = projects
          .slice(0, 4)
          .map(resumeProjectHtml)
          .join("");
      }

      resumeDownload.forEach(function (link) {
        if (siteSettings.resume) {
          link.href = siteSettings.resume;
        }
      });
    } catch (error) {
      console.error(error);
      if (skillsContainer) {
        skillsContainer.innerHTML = '<div class="col-12 content-error" role="status">Skills could not be loaded. Please refresh the page.</div>';
      }
      if (portfolioContainer) {
        portfolioContainer.innerHTML = '<div class="col-12 content-error" role="status">Projects could not be loaded. Please refresh the page.</div>';
      }
      if (linkedInPostsContainer) {
        linkedInPostsContainer.innerHTML = '<div class="col-12 content-error" role="status">LinkedIn posts could not be loaded. Please refresh the page.</div>';
      }
    }
  }

  document.addEventListener("DOMContentLoaded", renderPortfolioContent);
})();
