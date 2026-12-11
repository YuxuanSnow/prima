// PRIMA project page. Clips play while they are on screen, the scan line compares a photograph
// with its reconstruction, and the sections arrive as they scroll in.
(() => {
  "use strict";

  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canWatch = "IntersectionObserver" in window;

  // A clip plays only while it is on screen, so a page of twenty videos stays light.
  const clips = document.querySelectorAll("video.loop");
  if (canWatch) {
    const onScreen = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.play().catch(() => {});
          } else {
            entry.target.pause();
          }
        }
      },
      { threshold: 0.35 }
    );
    clips.forEach((clip) => onScreen.observe(clip));
  } else {
    clips.forEach((clip) => { clip.controls = true; });
  }

  // Sections fade in once.
  const arriving = document.querySelectorAll(".arrive");
  if (calm || !canWatch) {
    arriving.forEach((part) => part.classList.add("is-in"));
  } else {
    const arrival = new IntersectionObserver(
      (entries, watcher) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            watcher.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
    );
    arriving.forEach((part) => arrival.observe(part));
  }

  // The scan line: the photograph on its left, the reconstruction from the same camera on its
  // right. The pointer drags it; the invisible range input over the stage takes the keyboard.
  const stage = document.querySelector(".scan-stage");
  if (!stage) return;
  const photo = stage.querySelector(".scan-photo");
  const render = stage.querySelector(".scan-render");
  const range = stage.querySelector(".scan-range");
  const credit = document.querySelector(".scan-credit");
  const choices = document.querySelectorAll(".scan-picker button");
  let touched = false;

  const place = (percent) => {
    const position = Math.min(Math.max(percent, 0), 100);
    stage.style.setProperty("--pos", `${position}%`);
    range.value = String(position);
  };

  range.addEventListener("input", () => {
    touched = true;
    place(Number(range.value));
  });

  const under = (event) => {
    const box = stage.getBoundingClientRect();
    return ((event.clientX - box.left) / box.width) * 100;
  };
  stage.addEventListener("pointerdown", (event) => {
    touched = true;
    stage.setPointerCapture(event.pointerId);
    place(under(event));
  });
  stage.addEventListener("pointermove", (event) => {
    if (stage.hasPointerCapture(event.pointerId)) place(under(event));
  });

  // On first sight the line sweeps across once, as the scan does in the video.
  const sweep = () => {
    const started = performance.now();
    const seconds = 1.5;
    const step = (now) => {
      if (touched) return;
      const t = Math.min((now - started) / (seconds * 1000), 1);
      const eased = t * t * t * (t * (6 * t - 15) + 10);
      place(100 - 50 * eased);
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if (calm || !canWatch) {
    place(50);
  } else {
    place(100);
    const firstSight = new IntersectionObserver(
      (entries, watcher) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          watcher.disconnect();
          sweep();
        }
      },
      { threshold: 0.5 }
    );
    firstSight.observe(stage);
  }

  choices.forEach((choice) => {
    choice.addEventListener("click", () => {
      const scene = choice.dataset.scene;
      photo.src = `./static/scan/${scene}_photo.jpg`;
      render.src = `./static/scan/${scene}_render.jpg`;
      photo.alt = `Photograph: ${choice.dataset.label}`;
      render.alt = `Reconstruction from the same camera: ${choice.dataset.label}`;
      stage.style.setProperty("--ratio", choice.dataset.ratio);
      credit.textContent = choice.dataset.credit || "";
      choices.forEach((other) => other.setAttribute("aria-selected", String(other === choice)));
    });
  });
})();
