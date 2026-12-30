(() => {
  if (document.getElementById("likhitha-mlflow-nav")) return;

  const nav = document.createElement("aside");
  nav.id = "likhitha-mlflow-nav";
  nav.setAttribute("aria-label", "Likhitha Billa MLflow navigation");
  nav.innerHTML = `
    <div class="lb-brand">
      <div><strong>Likhitha Billa</strong><span>MLflow workspace</span></div>
    </div>
    <div class="lb-section-label">WORKSPACE</div>
    <a class="lb-nav-link" href="/#/experiments" data-section="experiments">
      <span class="lb-nav-icon">◫</span><span>Experiments</span>
    </a>
    <a class="lb-nav-link" href="/#/models" data-section="models">
      <span class="lb-nav-icon">◇</span><span>Models</span>
    </a>
    <div class="lb-divider"></div>
    <div class="lb-project-card">
      <span class="lb-project-dot"></span>
      <div><strong>TicketRouter</strong><span>Model tracking</span></div>
    </div>
    <div class="lb-nav-footer">Personal ML workspace</div>
  `;
  document.body.prepend(nav);

  const toggle = document.createElement("button");
  toggle.id = "likhitha-mlflow-menu-toggle";
  toggle.type = "button";
  toggle.setAttribute("aria-label", "Collapse MLflow menu");
  toggle.setAttribute("aria-expanded", "true");
  toggle.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`;
  document.body.append(toggle);

  const userMark = document.createElement("span");
  userMark.id = "likhitha-mlflow-user-mark";
  userMark.textContent = "LB";
  userMark.setAttribute("aria-label", "Likhitha Billa");

  const attachToggle = () => {
    if (userMark.isConnected) return;
    const docsLink = [...document.querySelectorAll("#root a")].find(
      (link) => link.textContent.trim() === "Docs" && link.href.includes("mlflow.org/docs")
    );
    if (docsLink) docsLink.insertAdjacentElement("afterend", userMark);
  };
  attachToggle();
  const headerObserver = new MutationObserver(attachToggle);
  headerObserver.observe(document.getElementById("root") || document.body, {
    childList: true,
    subtree: true,
  });
  toggle.addEventListener("click", () => {
    const collapsed = document.body.classList.toggle("lb-nav-collapsed");
    toggle.setAttribute("aria-expanded", String(!collapsed));
    toggle.setAttribute("aria-label", collapsed ? "Open MLflow menu" : "Collapse MLflow menu");
  });

  const updateActive = () => {
    const section = location.hash.includes("/models") ? "models" : "experiments";
    nav.querySelectorAll(".lb-nav-link").forEach((link) => {
      link.classList.toggle("lb-active", link.dataset.section === section);
    });
  };
  updateActive();
  window.addEventListener("hashchange", updateActive);
})();
