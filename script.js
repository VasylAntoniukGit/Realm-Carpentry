document.addEventListener("DOMContentLoaded", () => {
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate__animated");
        entry.target.classList.add("animate__fadeInUp");
        observer.unobserve(entry.target);
      }
    });
  });

  const services = document.querySelectorAll(".service");
  services.forEach((service) => {
    observer.observe(service);
  });

  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  const close_buttons = document.querySelectorAll(".close-button");
  const preview_imgs = document.querySelectorAll(".preview-img");
  const carousel_container = document.querySelectorAll(".carousel-container");

  navToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
  });
  navLinks.addEventListener("click", function () {
    navLinks.classList.remove("active");
  });

  preview_imgs.forEach((item, index) => {
    item.addEventListener("click", () => {
      carousel_container[index].classList.toggle("overlay");
    });
  });

  close_buttons.forEach((item, index) => {
    item.addEventListener("click", () => {
      carousel_container[index].classList.remove("overlay");
    });
  });
});
