const header = document.querySelector(".site-header");
const darkModules = document.querySelector(".dark-modules");

const revealItems = [
  ...document.querySelectorAll(
    ".benefit-card, .technology-copy h2, .technology-copy p, .technology-list li, .technology-visual, .specs-heading, .spec-card, .folding-content h2, .video-shell, .accessories-header, .accessory-card, .footer-group, .subscribe-card, .footer-social, .footer-logo"
  ),
];

revealItems.forEach((item) => item.classList.add("reveal-on-scroll"));

document.querySelectorAll(".benefit-card").forEach((item, index) => {
  item.style.setProperty("--reveal-delay", `${900 + index * 90}ms`);
});

document.querySelectorAll(".technology-list li").forEach((item, index) => {
  item.style.setProperty("--reveal-delay", `${780 + index * 65}ms`);
});

document
  .querySelector(".technology-visual")
  ?.style.setProperty("--reveal-delay", "1050ms");

document.querySelectorAll(".spec-card").forEach((item, index) => {
  item.style.setProperty("--reveal-delay", `${820 + index * 90}ms`);
});

document.querySelector(".video-shell")?.style.setProperty("--reveal-delay", "880ms");

document.querySelectorAll(".accessory-card").forEach((item, index) => {
  item.style.setProperty("--reveal-delay", `${820 + (index % 4) * 80}ms`);
});

const updateHeader = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 80);
};

const glowObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        darkModules.classList.add("glow-visible");
      }
    });
  },
  { rootMargin: "-18% 0px -20% 0px", threshold: 0.05 }
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  { rootMargin: "0px 0px -10% 0px", threshold: 0.12 }
);

if (darkModules) {
  glowObserver.observe(darkModules);
}

revealItems.forEach((item) => revealObserver.observe(item));
updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

document.querySelectorAll(".video-shell").forEach((shell) => {
  const video = shell.querySelector("video");
  const playButton = shell.querySelector(".video-play");

  video.addEventListener(
    "loadedmetadata",
    () => {
      if (video.currentTime < 2.8) {
        video.currentTime = 3;
      }
    },
    { once: true }
  );

  playButton.addEventListener("click", async () => {
    shell.classList.add("is-playing");
    video.controls = true;
    try {
      await video.play();
    } catch {
      shell.classList.remove("is-playing");
      video.controls = false;
    }
  });

  video.addEventListener("pause", () => {
    if (!video.ended) return;
    shell.classList.remove("is-playing");
    video.controls = false;
  });
});
