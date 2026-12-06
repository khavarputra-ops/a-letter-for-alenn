// ===================================
// ELEMENT HTML
// ===================================

const introScreen = document.getElementById("introScreen");
const videoScreen = document.getElementById("videoScreen");
const outroScreen = document.getElementById("outroScreen");

const playButton = document.getElementById("playButton");
const memoryVideo = document.getElementById("memoryVideo");

const finalLetter = document.getElementById("finalLetter");
const endingMusic = document.getElementById("endingMusic");
const lastMessage = document.getElementById("lastMessage");


// ===================================
// PESAN TERAKHIR
// ===================================

const message = `Alenn,

Makasih sudah menjadi bagian dari cerita ini.
Makasih untuk setiap tawa, waktu, dan kenangan
yang pernah kita lewati bersama.

Mungkin tidak semua hal berjalan sempurna,
tetapi setiap momen bersamamu akan selalu
punya tempat tersendiri di hati aku.

Semoga kamu selalu bahagia.
Jangan pernah lupa bahwa kamu pernah menjadi
bagian indah dari cerita hidup seseorang.

Terima kasih untuk semuanya. ♡`;


// ===================================
// MEMULAI VIDEO
// ===================================

playButton.addEventListener("click", async () => {
    introScreen.classList.add("fade-out");

    setTimeout(async () => {
        introScreen.style.display = "none";
        videoScreen.style.display = "flex";
        videoScreen.classList.add("fade-in");

        try {
            await memoryVideo.play();
        } catch (error) {
            console.log("Video gagal diputar:", error);
        }
    }, 1000);
});


// ===================================
// VIDEO SELESAI
// ===================================

memoryVideo.addEventListener("ended", () => {
    videoScreen.classList.add("fade-out");

    // MUSIK LANGSUNG DIMULAI
    endingMusic.volume = 0.5;
    endingMusic.currentTime = 130;

    endingMusic.play().catch(error => {
        console.log("Musik gagal diputar:", error);
    });

    setTimeout(() => {
        videoScreen.style.display = "none";
        outroScreen.style.display = "flex";
        outroScreen.classList.add("fade-in");

        typeWriter();
    }, 1000);
});

// ===================================
// EFEK MENGETIK
// ===================================

function typeWriter() {
    let index = 0;

    finalLetter.textContent = "";
    lastMessage.classList.remove("show");

    function write() {
        if (index < message.length) {
            finalLetter.textContent += message.charAt(index);
            index++;

            setTimeout(write, 45);
        } else {
            setTimeout(() => {
                endingMusic.volume = 0.5;

                endingMusic.play()
                    .then(() => {
                        console.log("Musik berhasil diputar!");
                    })
                    .catch(error => {
                        console.log("Musik gagal diputar:", error);
                    });

                lastMessage.classList.add("show");
            }, 1500);
        }
    }

    write();
}