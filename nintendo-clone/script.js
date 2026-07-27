const cookiesBanner = document.getElementById("cookies-notif");
const acceptBtn = document.getElementById("acceptBtn");
const declineBtn = document.getElementById("declineBtn");

if (localStorage.getItem("cookiesAccepted")) {
    cookiesBanner.style.display = "none";
}

cookiesBanner.classList.toggle("cookies-anim")

acceptBtn.addEventListener("click", () => {
    localStorage.setItem("cookiesAccepted", "true");

    cookiesBanner.style.display = "none";
});

declineBtn.addEventListener("click", () => {
    localStorage.setItem("cookiesAccepted", "false");

    cookiesBanner.style.display = "none";
});

localStorage.removeItem("cookiesAccepted");