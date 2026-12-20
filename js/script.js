document.documentElement.classList.add("js-enabled");
const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
      navigation.classList.remove("is-open");
    });
  });
}

// Keep the copyright year current.
const yearElement = document.querySelector("#year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Subtle reveal animation for content as it enters the viewport.
const revealItems = document.querySelectorAll(
  ".brands-content, .section-heading, .project-card, .stats-grid, .about-layout, .expertise-list > div"
);

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item) => {
    item.classList.add("reveal");
    revealObserver.observe(item);
  });
}


// =====================================
// PORTFOLIO VIDEO SOUND CONTROLS
// =====================================

const portfolioVideos = document.querySelectorAll(".portfolio-video");
const soundButtons = document.querySelectorAll(".sound-toggle");

portfolioVideos.forEach((video) => {
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
});

soundButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const video = button.closest(".video-frame")
      ?.querySelector(".portfolio-video");

    if (!video) return;

    portfolioVideos.forEach((otherVideo) => {
      if (otherVideo !== video) {
        otherVideo.muted = true;

        const otherButton = otherVideo.closest(".video-frame")
          ?.querySelector(".sound-toggle");

        if (otherButton) {
          otherButton.textContent = "SOUND OFF";
        }
      }
    });

    video.muted = !video.muted;

    button.textContent = video.muted ? "SOUND OFF" : "SOUND ON";
    button.setAttribute(
      "aria-label",
      video.muted ? "Unmute video" : "Mute video"
    );
  });
});
