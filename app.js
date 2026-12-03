function route() {
  const name = location.hash.replace(/^#\/?/, "") || "home";
  const views = document.querySelectorAll(".view");
  const found = [...views].some((v) => v.dataset.view === name);
  views.forEach((v) => v.classList.toggle("active", v.dataset.view === (found ? name : "home")));
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", route);
route();
