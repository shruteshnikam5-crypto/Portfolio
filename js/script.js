// Portfolio JavaScript

console.log("Portfolio loaded successfully");

// Smooth fade animation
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
    threshold: 0.18,
  }
);

sections.forEach((section) => {
  observer.observe(section);
});

// Scroll to top button
const scrollBtn = document.createElement("button");

scrollBtn.innerHTML = "&uarr;";
scrollBtn.id = "scrollTopBtn";
scrollBtn.setAttribute("aria-label", "Scroll to top");

document.body.appendChild(scrollBtn);

scrollBtn.style.position = "fixed";
scrollBtn.style.bottom = "20px";
scrollBtn.style.right = "20px";
scrollBtn.style.width = "48px";
scrollBtn.style.height = "48px";
scrollBtn.style.border = "1px solid rgba(103, 232, 249, 0.45)";
scrollBtn.style.borderRadius = "8px";
scrollBtn.style.background = "#06b6d4";
scrollBtn.style.color = "#000";
scrollBtn.style.fontSize = "22px";
scrollBtn.style.fontWeight = "bold";
scrollBtn.style.cursor = "pointer";
scrollBtn.style.display = "none";
scrollBtn.style.zIndex = "1000";
scrollBtn.style.boxShadow = "0 16px 34px rgba(6, 182, 212, 0.24)";

window.addEventListener("scroll", () => {
  scrollBtn.style.display = window.scrollY > 300 ? "block" : "none";
});

scrollBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// Active navbar link
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.forEach((item) => {
      item.classList.remove("text-cyan-300", "text-cyan-400");
    });

    link.classList.add("text-cyan-300");
  });
});

// Mobile navigation
const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
const mobileMenu = document.querySelector(".mobile-menu");

if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = mobileMenuBtn.getAttribute("aria-expanded") === "true";

    mobileMenuBtn.setAttribute("aria-expanded", String(!isOpen));
    mobileMenu.classList.toggle("hidden");
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// Dark / light mode
const themeToggle = document.querySelector(".theme-toggle");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    themeToggle.textContent = document.body.classList.contains("light-mode") ? "☀" : "☾";
  });
}

// Typing effect
const typingElement = document.getElementById("typing-text");

if (typingElement) {
  const roles = [
    "Aspiring Software Engineer",
    "Java Developer",
    "AI & Cloud Enthusiast",
    "Full Stack Project Builder"
  ];

  let roleIndex = 0;
  let charIndex = 0;

  function typeText() {
    if (charIndex < roles[roleIndex].length) {
      typingElement.textContent += roles[roleIndex].charAt(charIndex);
      charIndex++;
      setTimeout(typeText, 90);
    } else {
      setTimeout(deleteText, 1400);
    }
  }

  function deleteText() {
    if (charIndex > 0) {
      typingElement.textContent = roles[roleIndex].substring(0, charIndex - 1);
      charIndex--;
      setTimeout(deleteText, 45);
    } else {
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeText, 450);
    }
  }

  typeText();
}

// Animated statistics
const counters = document.querySelectorAll("[data-count]");
let countersStarted = false;

function animateCounters() {
  if (countersStarted || counters.length === 0) {
    return;
  }

  countersStarted = true;

  counters.forEach((counter) => {
    const target = Number(counter.dataset.count);
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 40));

    const timer = setInterval(() => {
      current += step;

      if (current >= target) {
        counter.textContent = `${target}+`;
        clearInterval(timer);
      } else {
        counter.textContent = current;
      }
    }, 35);
  });
}

const statsGrid = document.querySelector(".stats-grid");

if (statsGrid) {
  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounters();
        }
      });
    },
    { threshold: 0.4 }
  );

  statsObserver.observe(statsGrid);
}

// Project search and filter
const projectSearch = document.getElementById("projectSearch");
const filterButtons = document.querySelectorAll("[data-filter]");
const projectCards = document.querySelectorAll(".featured-project");
let activeFilter = "all";

function updateProjects() {
  const query = projectSearch ? projectSearch.value.trim().toLowerCase() : "";

  projectCards.forEach((card) => {
    const title = card.dataset.title || "";
    const category = card.dataset.category || "";
    const text = card.textContent.toLowerCase();
    const matchesFilter = activeFilter === "all" || category.includes(activeFilter);
    const matchesSearch = title.includes(query) || text.includes(query);

    card.style.display = matchesFilter && matchesSearch ? "" : "none";
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    updateProjects();
  });
});

if (projectSearch) {
  projectSearch.addEventListener("input", updateProjects);
}

// Contact form validation
const form = document.querySelector("form");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    alert("Thank you! Your message has been submitted.");
    form.reset();
  });
}
