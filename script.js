// ===============================
// LOADER
// ===============================

window.addEventListener("load", () => {
    setTimeout(() => {
        document.getElementById("loader").style.display = "none";
    }, 2500);
});

// ===============================
// MUSIC
// ===============================

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
const giftBtn = document.getElementById("giftBtn");

let playing = false;

giftBtn.addEventListener("click", () => {
    music.play();
    playing = true;

    document.querySelector(".message").scrollIntoView({
        behavior: "smooth"
    });
});

musicBtn.addEventListener("click", () => {
    if (playing) {
        music.pause();
        playing = false;
        musicBtn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
    } else {
        music.play();
        playing = true;
        musicBtn.innerHTML = '<i class="fa-solid fa-music"></i>';
    }
});

// ===============================
// ANNIVERSARY COUNTDOWN
// ===============================

const weddingDate = new Date("August 17, 2025 00:00:00");

function updateCounter() {

    const now = new Date();

    const diff = now - weddingDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    const years = Math.floor(days / 365);

    const months = Math.floor((days % 365) / 30);

    const remainingDays = (days % 365) % 30;

    document.getElementById("countdown").innerHTML = `
        ❤️ ${years} Year(s)<br>
        🌸 ${months} Month(s)<br>
        ✨ ${remainingDays} Day(s)
    `;
}

updateCounter();
setInterval(updateCounter, 60000);

// ===============================
// IMAGE POPUP
// ===============================

const images = document.querySelectorAll(".gallery-grid img");

images.forEach(img => {

    img.addEventListener("click", () => {

        const overlay = document.createElement("div");

        overlay.style.position = "fixed";
        overlay.style.left = 0;
        overlay.style.top = 0;
        overlay.style.width = "100%";
        overlay.style.height = "100%";
        overlay.style.background = "rgba(0,0,0,.95)";
        overlay.style.display = "flex";
        overlay.style.alignItems = "center";
        overlay.style.justifyContent = "center";
        overlay.style.cursor = "pointer";
        overlay.style.zIndex = 99999;

        const image = document.createElement("img");

        image.src = img.src;
        image.style.maxWidth = "90%";
        image.style.maxHeight = "90%";
        image.style.borderRadius = "20px";
        image.style.boxShadow = "0 0 40px gold";

        overlay.appendChild(image);

        overlay.onclick = () => overlay.remove();

        document.body.appendChild(overlay);

    });

});

// ===============================
// FLOATING HEARTS
// ===============================

function createHeart() {

    const heart = document.createElement("div");

    heart.innerHTML = "❤️";

    heart.style.position = "fixed";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.top = window.innerHeight + "px";
    heart.style.fontSize = (15 + Math.random() * 25) + "px";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = 1000;

    document.body.appendChild(heart);

    let pos = window.innerHeight;

    const timer = setInterval(() => {

        pos -= 2;

        heart.style.top = pos + "px";

        if (pos < -100) {

            clearInterval(timer);

            heart.remove();

        }

    }, 20);

}

setInterval(createHeart, 800);

// ===============================
// FAKE FIREWORKS
// ===============================

document.getElementById("fireworks").addEventListener("click", () => {

    for (let i = 0; i < 80; i++) {

        const spark = document.createElement("div");

        spark.style.position = "fixed";
        spark.style.left = "50%";
        spark.style.top = "50%";
        spark.style.width = "8px";
        spark.style.height = "8px";
        spark.style.borderRadius = "50%";
        spark.style.background = `hsl(${Math.random()*360},100%,60%)`;
        spark.style.pointerEvents = "none";
        spark.style.zIndex = 9999;

        document.body.appendChild(spark);

        const x = (Math.random() - 0.5) * 900;
        const y = (Math.random() - 0.5) * 900;

        spark.animate([
            {
                transform: "translate(0,0)",
                opacity: 1
            },
            {
                transform: `translate(${x}px,${y}px)`,
                opacity: 0
            }
        ], {
            duration: 1800
        });

        setTimeout(() => spark.remove(), 1800);

    }

});

// ===============================
// SCROLL ANIMATION
// ===============================

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.animate([
                {
                    opacity: 0,
                    transform: "translateY(50px)"
                },
                {
                    opacity: 1,
                    transform: "translateY(0)"
                }
            ], {
                duration: 1000,
                fill: "forwards"
            });

        }

    });

}, {
    threshold: 0.2
});

sections.forEach(section => observer.observe(section));