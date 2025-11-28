// Initialize all p5 sketches
document.addEventListener("DOMContentLoaded", function () {
  // Create p5 instances for each week
  new p5(week1Sketch, "sketch-week1");
  new p5(week2Sketch, "sketch-week2");
  new p5(week3Sketch, "sketch-week3");
  new p5(week4Sketch, "sketch-week4");

  // Smooth scrolling for navigation links
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });

  // Highlight active navigation based on scroll position
  window.addEventListener("scroll", function () {
    const sections = document.querySelectorAll(".sketch-section");
    const navLinks = document.querySelectorAll(".nav-link");

    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= sectionTop - sectionHeight / 3) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === "#" + current) {
        link.classList.add("active");
      }
    });
  });
});
