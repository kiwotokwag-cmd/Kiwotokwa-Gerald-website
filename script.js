(function () {
  const burger = document.querySelector(".burger");
  const navLinks = document.querySelector(".nav-links");

  if (!burger || !navLinks) return;

  burger.addEventListener("click", function () {
    const open = navLinks.classList.toggle("nav-open");
    burger.classList.toggle("burger-open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });

  navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.classList.remove("nav-open");
      burger.classList.remove("burger-open");
      burger.setAttribute("aria-expanded", "false");
    });
  });
})();
