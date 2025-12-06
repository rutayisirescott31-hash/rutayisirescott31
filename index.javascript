// Toggle Extra Info Button (for About page)
const toggleBtn = document.getElementById("toggle-info");
if (toggleBtn) {
  const extraInfo = document.getElementById("extra-info");

  toggleBtn.addEventListener("click", function () {
    if (extraInfo.classList.contains("hidden")) {
      extraInfo.classList.remove("hidden");
      toggleBtn.textContent = "Show Less Info";
    } else {
      extraInfo.classList.add("hidden");
      toggleBtn.textContent = "Show More Info";
    }
  });
}

// Animate Skill Bars
const skillBars = document.querySelectorAll(".skill-progress");

if (skillBars.length > 0) {
  const skillObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const progress = entry.target.getAttribute("data-progress");
          entry.target.style.width = progress + "%";
          entry.target.textContent = progress + "%";
        }
      });
    },
    { threshold: 0.5 }
  );

  skillBars.forEach((bar) => {
    skillObserver.observe(bar);
  });
}

// Back to Top Button
const backToTopBtn = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {
  if (window.pageYOffset > 300) {
    backToTopBtn.classList.remove("hidden");
  } else {
    backToTopBtn.classList.add("hidden");
  }
});

backToTopBtn.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// Fade-in Animation for Sections
const sections = document.querySelectorAll("section");

const observerOptions = {
  threshold: 0.2
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

sections.forEach((section) => {
  section.style.opacity = "0";
  section.style.transform = "translateY(20px)";
  section.style.transition = "opacity 0.6s, transform 0.6s";
  observer.observe(section);
});

// Add sparkle effect on button click
document.querySelectorAll(".btn").forEach((button) => {
  button.addEventListener("click", function (e) {
    const sparkle = document.createElement("span");
    sparkle.style.position = "absolute";
    sparkle.style.left = e.offsetX + "px";
    sparkle.style.top = e.offsetY + "px";
    sparkle.style.width = "10px";
    sparkle.style.height = "10px";
    sparkle.style.background = "white";
    sparkle.style.borderRadius = "50%";
    sparkle.style.pointerEvents = "none";
    sparkle.style.animation = "sparkleEffect 0.6s ease-out";

    this.style.position = "relative";
    this.appendChild(sparkle);

    setTimeout(() => sparkle.remove(), 600);
  });
});

// Add sparkle animation
const style = document.createElement("style");
style.textContent = `
    @keyframes sparkleEffect {
        0% {
            transform: scale(0);
            opacity: 1;
        }
        100% {
            transform: scale(3);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

console.log("Welcome to Rutayisire Scott Keith's Interactive Portfolio! 🎉");
