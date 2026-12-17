const scene = document.querySelector(".scene");
const beats = [...document.querySelectorAll(".beat")];
const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    const n = beats.indexOf(e.target);
    scene.dataset.step = n;
    scene.className = "scene" + " s1 s2 s3 s4 s5".slice(0, n * 3);
  }
}, { rootMargin: "-45% 0px -45% 0px" });
beats.forEach((b) => io.observe(b));
