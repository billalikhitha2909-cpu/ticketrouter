(() => {
  if (document.getElementById("likhitha-mlflow-nav")) return;

  const nav = document.createElement("aside");
  nav.id = "likhitha-mlflow-nav";
  nav.setAttribute("aria-label", "Likhitha Billa MLflow navigation");
  nav.innerHTML = `
    <div class="lb-brand">
      <div class="lb-mark">LB</div>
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

  const updateActive = () => {
    const section = location.hash.includes("/models") ? "models" : "experiments";
    nav.querySelectorAll(".lb-nav-link").forEach((link) => {
      link.classList.toggle("lb-active", link.dataset.section === section);
    });
  };
  updateActive();
  window.addEventListener("hashchange", updateActive);
})();
