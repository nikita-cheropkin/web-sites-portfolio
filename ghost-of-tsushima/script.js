const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const closeBtn = document.getElementById("closeBtn");
const menuFrame = document.querySelector(".mobile-menu");

mobileMenuBtn.addEventListener("click", () => {
    menuFrame.classList.toggle("open-menu");
});

closeBtn.addEventListener("click", () => {
    menuFrame.classList.toggle("open-menu");
});