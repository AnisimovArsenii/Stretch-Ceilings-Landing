const header = document.querySelector("[data-header]");
const menuButton = document.querySelector("[data-menu-button]");
const nav = document.querySelector("[data-nav]");
const area = document.querySelector("[data-area]");
const lights = document.querySelector("[data-lights]");
const areaValue = document.querySelector("[data-area-value]");
const lightsValue = document.querySelector("[data-lights-value]");
const price = document.querySelector("[data-price]");
const ceilingType = document.querySelector("[data-ceiling-type]");
const roomType = document.querySelector("[data-room-type]");
const complexity = document.querySelector("[data-complexity]");
const form = document.querySelector("[data-form]");

const money = new Intl.NumberFormat("ru-RU");

function updateHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 16);
}

function toggleMenu(force) {
  const isOpen = typeof force === "boolean" ? force : !document.body.classList.contains("menu-open");
  document.body.classList.toggle("menu-open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
}

function setRangeProgress(input) {
  const min = Number(input.min);
  const max = Number(input.max);
  const value = Number(input.value);
  const progress = ((value - min) / (max - min)) * 100;
  input.style.setProperty("--progress", `${progress}%`);
}

function calculatePrice() {
  const areaAmount = Number(area.value);
  const lightAmount = Number(lights.value);
  const typeAdd = {
    matte: 450,
    glossy: 1550,
    satin: 950,
    fabric: 3150,
  };
  const roomAdd = {
    living: 0,
    bedroom: 300,
    kitchen: 900,
    bathroom: 1400,
  };
  const complexityAdd = {
    standard: 0,
    cornice: 2300,
    shadow: 3200,
    multi: 5600,
  };

  const total =
    areaAmount * 420 +
    lightAmount * 450 +
    typeAdd[ceilingType.value] +
    roomAdd[roomType.value] +
    complexityAdd[complexity.value];

  areaValue.textContent = areaAmount;
  lightsValue.textContent = lightAmount;
  price.textContent = `${money.format(total)} ₽`;
  setRangeProgress(area);
  setRangeProgress(lights);
}

function updateCountdown() {
  const now = new Date();
  const end = new Date(now.getFullYear(), now.getMonth() + 1, 1, 0, 0, 0);
  const diff = Math.max(0, end - now);
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const pad = (value) => String(value).padStart(2, "0");

  document.querySelector("[data-days]").textContent = pad(days);
  document.querySelector("[data-hours]").textContent = pad(hours);
  document.querySelector("[data-minutes]").textContent = pad(minutes);
  document.querySelector("[data-seconds]").textContent = pad(seconds);
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

menuButton.addEventListener("click", () => toggleMenu());
nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    toggleMenu(false);
  }
});

[area, lights, ceilingType, roomType, complexity].forEach((control) => {
  control.addEventListener("input", calculatePrice);
  control.addEventListener("change", calculatePrice);
});
calculatePrice();

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((item) => {
      const selected = item === tab;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-selected", String(selected));
    });
  });
});

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -40px" },
  );

  document.querySelectorAll(".reveal").forEach((item) => observer.observe(item));
} else {
  document.querySelectorAll(".reveal").forEach((item) => item.classList.add("is-visible"));
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
});

updateCountdown();
setInterval(updateCountdown, 1000);
