// ===================================
// A LETTER FOR ALENN
// Made with love by Lery
// ===================================


// SURAT CINTA
const letterText = `Happy birthday, Alenn. ♡

On your special day, I just want to remind you how special you are.

Maybe I can't always be there beside you, but I hope you know that you have someone who genuinely wishes to see you happy.

Thank you for being part of my days, for every little moment, every laugh, and every memory we've shared.

I hope this new chapter brings you endless happiness, beautiful experiences, and everything your heart has been wishing for.

Please keep being you, because you are already someone special.

Once again, happy birthday, Alenn.

With love,
Lery ♡`;


// ===================================
// 1. OPENING SURPRISE
// ===================================

function openWebsite() {
    const opening = document.getElementById("opening");
    const main = document.getElementById("mainWebsite");

    startBackgroundMusic();

    // Buka amplop
    opening.classList.add("opened");

    // Tunggu animasi amplop selesai
    setTimeout(() => {

        // Transisi halaman opening
        opening.style.opacity = "0";
        opening.style.transform = "scale(1.05)";

        setTimeout(() => {
            opening.style.display = "none";
            main.style.display = "block";

            setTimeout(() => {
                main.style.opacity = "1";
            }, 100);

            startTyping();
            startFloatingHearts();
            startPetals();

        }, 1200);

    }, 1000);
}


// ===================================
// 2. ANIMASI MENGETIK SURAT
// ===================================

let typingInterval;

function startTyping() {

    const letter = document.getElementById("letterText");

    clearInterval(typingInterval);

    letter.textContent = "";

    let index = 0;

    typingInterval = setInterval(() => {

        letter.textContent += letterText.charAt(index);

        index++;

        if (index >= letterText.length) {

            clearInterval(typingInterval);

        }

    }, 40);

}


// 3. KEJUTAN KUE ULANG TAHUN

let wishClicked = false;

function blowCandle() {

    if (wishClicked) return;

    wishClicked = true;

    const flame = document.getElementById("flame");
    const smoke = document.getElementById("smoke");
    const message = document.getElementById("wishMessage");

    // Api mengecil dan padam
    flame.classList.add("off");

    // Asap mulai muncul
    setTimeout(() => {
        smoke.classList.add("show");
    }, 400);

    message.innerHTML =
        "May all your wishes come true, Alenn. ♡";

    for (let i = 0; i < 35; i++) {

        setTimeout(() => {
            createHeart();
        }, i * 100);

    }

}

// ===================================
// 4. ANIMASI HATI TERBANG
// ===================================

function createHeart() {

    const heart = document.createElement("div");

    heart.innerHTML = ["♥", "♡", "✦", "❀"][
        Math.floor(Math.random() * 4)
    ];

    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-30px";

    heart.style.fontSize =
        (12 + Math.random() * 20) + "px";

    heart.style.color = "#d49aa5";

    heart.style.pointerEvents = "none";
    heart.style.zIndex = "999";

    heart.style.transition =
        "transform 6s linear, opacity 6s linear";

    document.body.appendChild(heart);

    requestAnimationFrame(() => {

        heart.style.transform =
            `translateY(-110vh) rotate(${Math.random() * 360}deg)`;

        heart.style.opacity = "0";

    });

    setTimeout(() => {

        heart.remove();

    }, 6500);

}


// ===================================
// 5. HATI MUNCUL SECARA OTOMATIS
// ===================================

let heartAnimationStarted = false;

function startFloatingHearts() {

    if (heartAnimationStarted) return;

    heartAnimationStarted = true;

    setInterval(() => {

        createHeart();

    }, 1200);

}


// ===================================
// 6. EFEK SCROLL
// ===================================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.15
});

document.querySelectorAll(
    ".memories, .letter-section, .birthday-section, .ending"
)
.forEach(section => {

    observer.observe(section);

});


// ===================================
// WEBSITE READY ♡
// ===================================

console.log("A Letter for Alenn is ready. ♡");
console.log("Made with love by Lery.");

function openPhoto(element) {
    const image = element.querySelector("img");

    const modal = document.getElementById("photoModal");
    const modalImage = document.getElementById("modalImage");
    const caption = document.getElementById("modalCaption");

    modalImage.src = image.src;
    caption.textContent = "";

    modal.classList.add("active");
}

function closePhoto() {
    document.getElementById("photoModal").classList.remove("active");
}

const bgMusic = document.getElementById("bgMusic");
const musicButton = document.getElementById("musicButton");

// MEMULAI MUSIK OTOMATIS
function startBackgroundMusic() {
    bgMusic.volume = 0.5;

    const playMusic = () => {
        bgMusic.currentTime = 75;

        bgMusic.play().then(() => {
            musicButton.innerHTML = "♫ PAUSE MUSIC";
        }).catch(error => {
            console.log(error);
        });
    };

    if (bgMusic.readyState >= 1) {
        playMusic();
    } else {
        bgMusic.addEventListener("loadedmetadata", playMusic, {
            once: true
        });
    }
}

// TOMBOL PLAY / PAUSE
function toggleMusic() {
    if (bgMusic.paused) {
        bgMusic.play();
        musicButton.innerHTML = "♫ PAUSE MUSIC";
    } else {
        bgMusic.pause();
        musicButton.innerHTML = "♫ PLAY MUSIC";
    }
}

const timelineItems = document.querySelectorAll(".timeline-item");

const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            timelineObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2
});

timelineItems.forEach((item) => {
    timelineObserver.observe(item);
});

// ===================================
// 7. FALLING ROSE PETALS
// ===================================

function createPetal() {

    const petal = document.createElement("div");

    petal.className = "rose-petal";
    petal.innerHTML = ["❀", "✿", "❁"][
        Math.floor(Math.random() * 3)
    ];

    petal.style.left = Math.random() * 100 + "vw";
    petal.style.animationDuration =
        (5 + Math.random() * 5) + "s";

    document.body.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 10000);

}

function startPetals() {

    setInterval(() => {
        createPetal();
    }, 500);

}

// SECRET MESSAGE
function revealSecret() {

    const message = document.getElementById("secretMessage");
    const button = document.querySelector(".secret-button");

    if (message.style.display === "block") {
        return;
    }

    message.style.display = "block";
    button.innerHTML = "YOUR SECRET IS OPENED ♡";
    button.disabled = true;

    message.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

// VIRTUAL HUG
function sendHug() {
    const animation = document.getElementById("hugAnimation");
    const message = document.getElementById("hugMessage");

    animation.classList.remove("active");

    void animation.offsetWidth;

    animation.classList.add("active");
    message.classList.add("show");

    message.innerHTML = "Sending you the warmest hug. I wish I could hug you for real, Alenn. ♡";

    createHeart();
}

// =================================
// BIRTHDAY CALENDAR
// =================================

const calendarDates = document.getElementById("calendarDates");

function createCalendar() {

    const daysInMonth = 31;
    const firstDay = 2; // Desember 2026 dimulai hari Selasa

    for (let i = 0; i < firstDay; i++) {
        const empty = document.createElement("span");
        calendarDates.appendChild(empty);
    }

    for (let day = 1; day <= daysInMonth; day++) {

        const date = document.createElement("span");

        date.textContent = day;
        date.style.animationDelay = `${day * 0.06}s`;

        if (day === 9) {
            date.classList.add("special-date");
        }

        calendarDates.appendChild(date);
    }
}

createCalendar();

