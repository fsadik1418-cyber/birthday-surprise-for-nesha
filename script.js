document.querySelectorAll(".hotspot").forEach((spot) => {
  spot.addEventListener("click", (e) => {
    const target = spot.dataset.target;
    if (!target) return;
    e.preventDefault();
    window.location.href = target;
  });
});
