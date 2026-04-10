const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const themeButton = document.getElementById("themeButton");
const greetButton = document.getElementById("greetButton");
const welcomeMessage = document.getElementById("welcomeMessage");
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

const accentThemes = [
  { accent: "#c96b3b", accentDark: "#9f4f27" },
  { accent: "#287271", accentDark: "#1b5453" },
  { accent: "#8f5c38", accentDark: "#6e4428" }
];

let activeThemeIndex = 0;

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

themeButton.addEventListener("click", () => {
  activeThemeIndex = (activeThemeIndex + 1) % accentThemes.length;
  const nextTheme = accentThemes[activeThemeIndex];

  document.documentElement.style.setProperty("--accent", nextTheme.accent);
  document.documentElement.style.setProperty("--accent-dark", nextTheme.accentDark);
});

greetButton.addEventListener("click", () => {
  welcomeMessage.textContent = "Thanks for visiting my webpage. I am happy to share my learning journey with you.";
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    formStatus.textContent = "Please fill in all fields before submitting.";
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    formStatus.textContent = "Please enter a valid email address.";
    return;
  }

  formStatus.textContent = `Thank you, ${name}. Your message has been submitted successfully.`;
  contactForm.reset();
});
