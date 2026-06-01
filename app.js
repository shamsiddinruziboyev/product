const homeBtn = document.getElementById("homeBtn");
const aboutBtn = document.getElementById("aboutBtn");
const serviceBtn = document.getElementById("serviceBtn");

const home = document.getElementById("home");
const about = document.getElementById("about");
const service = document.getElementById("service");

function hideAll() {
  home.classList.add("hidden");
  about.classList.add("hidden");
  service.classList.add("hidden");
}

// Home
homeBtn.addEventListener("click", () => {
  hideAll();
  home.classList.remove("hidden");
});

// About
aboutBtn.addEventListener("click", () => {
  hideAll();
  about.classList.remove("hidden");
});

// Service
serviceBtn.addEventListener("click", () => {
  hideAll();
  service.classList.remove("hidden");
});