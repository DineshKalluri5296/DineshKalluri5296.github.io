
/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuButton = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuButton && navLinks) {

  menuButton.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuButton.setAttribute("aria-expanded", String(isOpen));

    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );

  });

  navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

      navLinks.classList.remove("open");

      menuButton.setAttribute("aria-expanded", "false");

      menuButton.setAttribute("aria-label", "Open navigation");

    });

  });

}


/* =========================================
   AUTOMATIC FOOTER YEAR
========================================= */

const yearElement = document.getElementById("current-year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


/* =========================================
   AWS EKS ARCHITECTURE POPUP
========================================= */

const architectureModal =
  document.getElementById("architectureModal");

const viewArchitecture =
  document.getElementById("viewArchitecture");

const closeArchitecture =
  document.getElementById("closeArchitecture");

let previousFocus = null;


/* OPEN ARCHITECTURE */

function openArchitecture() {

  if (!architectureModal) return;

  previousFocus = document.activeElement;

  architectureModal.classList.add("show");

  architectureModal.setAttribute("aria-hidden", "false");

  document.body.style.overflow = "hidden";

  if (closeArchitecture) {
    closeArchitecture.focus();
  }

}


/* CLOSE ARCHITECTURE */

function hideArchitecture() {

  if (!architectureModal) return;

  architectureModal.classList.remove("show");

  architectureModal.setAttribute("aria-hidden", "true");

  document.body.style.overflow = "";

  if (previousFocus && typeof previousFocus.focus === "function") {
    previousFocus.focus();
  }

}


/* BUTTON EVENTS */

if (viewArchitecture) {

  viewArchitecture.addEventListener("click", openArchitecture);

}

if (closeArchitecture) {

  closeArchitecture.addEventListener("click", hideArchitecture);

}


/* CLOSE WHEN CLICKING OUTSIDE */

if (architectureModal) {

  architectureModal.addEventListener("click", event => {

    if (event.target === architectureModal) {
      hideArchitecture();
    }

  });

}


/* CLOSE USING ESCAPE KEY */

document.addEventListener("keydown", event => {

  if (
    event.key === "Escape" &&
    architectureModal &&
    architectureModal.classList.contains("show")
  ) {
    hideArchitecture();
  }

});
