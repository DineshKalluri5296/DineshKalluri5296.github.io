
// Mobile navigation
const menuButton = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            menuButton.setAttribute("aria-expanded", "false");
        });
    });
}

// Footer year
const yearElement = document.getElementById("current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// AWS EKS Architecture popup
const architectureModal =
    document.getElementById("architectureModal");

const viewArchitecture =
    document.getElementById("viewArchitecture");

const closeArchitecture =
    document.getElementById("closeArchitecture");

// Open popup
if (viewArchitecture && architectureModal) {
    viewArchitecture.addEventListener("click", () => {
        architectureModal.classList.add("show");
        architectureModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    });
}

// Close popup
function hideArchitecture() {
    if (architectureModal) {
        architectureModal.classList.remove("show");
        architectureModal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }
}

if (closeArchitecture) {
    closeArchitecture.addEventListener("click", hideArchitecture);
}

// Close when clicking outside the image
if (architectureModal) {
    architectureModal.addEventListener("click", event => {
        if (event.target === architectureModal) {
            hideArchitecture();
        }
    });
}

// Close using Escape key
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        hideArchitecture();
    }
});
