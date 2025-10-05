// Smooth scroll navigation
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(link.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
  });
});

// Toggle extra info in About section
document.getElementById("moreAboutBtn").addEventListener("click", function() {
  const moreText = document.getElementById("moreAbout");
  moreText.classList.toggle("hidden");
  this.textContent = moreText.classList.contains("hidden") ? "More About Me" : "Show Less";
});

// Show more projects
document.getElementById("showMoreProjects").addEventListener("click", function() {
  const extras = [document.getElementById("extraProjects"), document.getElementById("extraProjects2")];
  extras.forEach(card => card.classList.toggle("hidden"));
  this.textContent = extras[0].classList.contains("hidden") ? "Show More Projects" : "Show Fewer Projects";
});

// Skill info display
const skillBoxes = document.querySelectorAll(".skill-box");
const skillInfo = document.getElementById("skillInfo");

const info = {
  "HTML": "I create structured, accessible web pages using semantic HTML.",
  "CSS": "I design vibrant, responsive layouts with Grid, Flexbox, and animations.",
  "JavaScript": "I make websites come alive with interactivity and dynamic effects.",
  "Python": "I build smart tools and automation using Python and data libraries.",
  "Arduino": "I design IoT systems combining sensors and embedded logic.",
  "IoT Integration": "I merge hardware, software, and cloud into seamless smart projects."
};

skillBoxes.forEach(box => {
  box.addEventListener("click", () => {
    const skill = box.dataset.skill;
    skillInfo.textContent = info[skill];
  });
});

// Contact button action
document.getElementById("contactBtn").addEventListener("click", () => {
  alert("📧 Thanks for reaching out! Dharun will get back to you at dharunkrishna630@gmail.com");
});

