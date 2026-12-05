(() => {
  const slot = document.getElementById("cta-slot");
  const button = document.getElementById("yalda-cta");
  const url = document.querySelector('meta[name="yalda-cta-url"]').content.trim();

  // When the campaign URL is supplied, use a native, keyboard-accessible link.
  if (url) {
    const link = document.createElement("a");
    link.id = button.id;
    link.className = button.className;
    link.href = url;
    link.append(...button.childNodes);
    button.replaceWith(link);
  }

  // The slot reserves space so docking the same control never shifts the page.
  function updateDock() {
    const bounds = slot.getBoundingClientRect();
    slot.classList.toggle("is-docked", bounds.top >= 0 && bounds.bottom <= window.innerHeight - 3);
  }
  updateDock();
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(updateDock, {
      rootMargin: "0px 0px -3px 0px",
      threshold: [0, 1]
    });
    observer.observe(slot);
  } else {
    window.addEventListener("scroll", updateDock, { passive: true });
  }
  window.addEventListener("resize", updateDock, { passive: true });
  window.addEventListener("pageshow", updateDock);
})();
