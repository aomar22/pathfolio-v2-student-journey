/*
 * Shared sidebar. Replaces <div data-component="sidebar"></div> on every page.
 *
 * The active nav item comes from <body data-page="...">, falling back to the
 * current file name (site root = "index").
 *
 * Classic script (no ES modules) so pages still work over file://. Must load
 * before Lucide and script.js, which calls lucide.createIcons() for this markup.
 */
(() => {
  const NAV_GROUPS = [
    {
      label: "Workspace",
      items: [
        { id: "index", href: "index.html", icon: "layout-dashboard", label: "Dashboard" },
        { id: "projects", href: "projects.html", icon: "folder-kanban", label: "Projects" },
        { id: "ai-reflection-guide", href: "ai-reflection-guide.html", icon: "sparkles", label: "AI Reflection Workspace" },
        { id: "reflections-log", href: "reflections-log.html", icon: "notebook-pen", label: "Reflections" },
        { id: "portfolio-builder", href: "portfolio-builder.html", icon: "briefcase-business", label: "Portfolio Builder" },
        // Not built yet (skills.js exists, skills.html does not):
        // { id: "skills", href: "skills.html", icon: "badge-check", label: "Skills" },
        { id: "analytics", href: "analytics.html", icon: "chart-column", label: "Analytics" },
      ],
    },
    {
      label: "Utilities",
      className: "nav-utility",
      items: [
        { id: "settings", href: "#", icon: "settings", label: "Settings" },
        { id: "logout", href: "#", icon: "log-out", label: "Log Out" },
        { id: "help", href: "#", icon: "circle-help", label: "Help" },
      ],
    },
  ];

  const getCurrentPage = () => {
    if (document.body.dataset.page) {
      return document.body.dataset.page;
    }
    const file = window.location.pathname.split("/").pop();
    return file ? file.replace(/\.html$/, "") : "index";
  };

  const renderNav = (currentPage) =>
    NAV_GROUPS.map((group) => {
      const labelClass = ["nav-group-label", group.className].filter(Boolean).join(" ");
      const links = group.items
        .map((item) => {
          const isActive = item.id === currentPage;
          const className = isActive ? "nav-item active" : "nav-item";
          const ariaCurrent = isActive ? ' aria-current="page"' : "";
          return `<a href="${item.href}" class="${className}"${ariaCurrent}><i data-lucide="${item.icon}"></i><span>${item.label}</span></a>`;
        })
        .join("\n");
      return `<p class="${labelClass}">${group.label}</p>\n${links}`;
    }).join("\n");

  const renderSidebar = (placeholder) => {
    placeholder.outerHTML = `
      <aside class="sidebar glass-card">
        <div class="sidebar-main">
          <div class="brand">
            <img src="logo.png" alt="PathFolio logo" class="brand-logo" />
            <div>
              <p class="brand-tagline">
                <strong>PathFolio</strong><br />
                Document.<br />
                Reflect.<br />
                Grow.
              </p>
            </div>
          </div>

          <nav class="nav-list" aria-label="Main navigation">
            ${renderNav(getCurrentPage())}
          </nav>
        </div>
      </aside>`;
  };

  document.querySelectorAll('[data-component="sidebar"]').forEach(renderSidebar);
})();
