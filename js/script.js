// ======================================
// Portfolio JavaScript
// ======================================

console.log("Portfolio Loaded Successfully 🚀");

// Smooth Fade Animation
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-up");
      }
    });
  },
  {
    threshold: 0.2,
  }
);

sections.forEach((section) => {
  observer.observe(section);
});

// ======================================
// Scroll To Top Button
// ======================================

const scrollBtn = document.createElement("button");

scrollBtn.innerHTML = "↑";
scrollBtn.id = "scrollTopBtn";

document.body.appendChild(scrollBtn);

scrollBtn.style.position = "fixed";
scrollBtn.style.bottom = "20px";
scrollBtn.style.right = "20px";
scrollBtn.style.padding = "12px 18px";
scrollBtn.style.border = "none";
scrollBtn.style.borderRadius = "50%";
scrollBtn.style.background = "#06b6d4";
scrollBtn.style.color = "#000";
scrollBtn.style.fontSize = "20px";
scrollBtn.style.fontWeight = "bold";
scrollBtn.style.cursor = "pointer";
scrollBtn.style.display = "none";
scrollBtn.style.zIndex = "1000";

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollBtn.style.display = "block";
  } else {
    scrollBtn.style.display = "none";
  }
});

scrollBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// ======================================
// Active Navbar Link
// ======================================

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.forEach((item) => {
      item.classList.remove("text-cyan-400");
    });

    link.classList.add("text-cyan-400");
  });
});

// ======================================
// Typing Effect
// ======================================

// HTML मध्ये हे element add कर:
// <span id="typing-text"></span>

const typingElement = document.getElementById("typing-text");

if (typingElement) {
  const roles = [
    "MCA Student",
    "Frontend Developer",
    "Python Learner",
    "Future Software Engineer"
  ];

  let roleIndex = 0;
  let charIndex = 0;

  function typeText() {
    if (charIndex < roles[roleIndex].length) {
      typingElement.textContent += roles[roleIndex].charAt(charIndex);
      charIndex++;
      setTimeout(typeText, 100);
    } else {
      setTimeout(deleteText, 1500);
    }
  }

  function deleteText() {
    if (charIndex > 0) {
      typingElement.textContent =
        roles[roleIndex].substring(0, charIndex - 1);

      charIndex--;
      setTimeout(deleteText, 50);
    } else {
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeText, 500);
    }
  }

  typeText();
}

// ======================================
// Contact Form Validation
// ======================================

const form = document.querySelector("form");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    alert("Thank you! Your message has been submitted.");

    form.reset();
  });
}



