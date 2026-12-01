// Menú adaptable para celulares
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("is-open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
}

// Galería: abrir cada imagen en una ventana ampliada
const galleryCards = document.querySelectorAll(".gallery-card");
const imageModal = document.getElementById("imageModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalClose = document.getElementById("modalClose");

function openImage(card) {
    if (!imageModal || !modalImage) {
        return;
    }

    modalImage.src = card.dataset.image;
    modalImage.alt = card.dataset.title || "Imagen de la galería";
    modalTitle.textContent = card.dataset.title || "Galería";
    modalDescription.textContent = card.dataset.description || "";

    imageModal.classList.add("is-open");
    imageModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose.focus();
}

function closeImage() {
    if (!imageModal) {
        return;
    }

    imageModal.classList.remove("is-open");
    imageModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

galleryCards.forEach((card) => {
    card.addEventListener("click", () => {
        openImage(card);
    });
});

if (modalClose) {
    modalClose.addEventListener("click", closeImage);
}

if (imageModal) {
    imageModal.addEventListener("click", (event) => {
        if (event.target === imageModal) {
            closeImage();
        }
    });
}

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeImage();
    }
});
