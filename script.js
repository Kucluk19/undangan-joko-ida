AOS.init({ duration: 1500 });

let isAutoScrolling = true;
let isMuted = false;

// 1. Countdown Logic
const target = new Date("August 17, 2027 10:00:00").getTime();
function updateTimer() {
    const diff = target - new Date().getTime();
    document.getElementById("days").innerText = String(Math.floor(diff / 86400000)).padStart(2, '0');
    document.getElementById("hours").innerText = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, '0');
    document.getElementById("mins").innerText = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
    document.getElementById("secs").innerText = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
}
setInterval(updateTimer, 1000);

// 2. Buka Undangan
function bukaUndangan() {
    gsap.to("#cover", { opacity: 0, duration: 1, onComplete: () => {
        document.getElementById("cover").style.display = "none";
        document.getElementById("main-content").classList.remove("hidden");
        document.getElementById("btnScroll").classList.remove("hidden");
        document.getElementById("bgMusic").play();
        startAutoScroll();
    }});
}

function startAutoScroll() {
    setInterval(() => {
        if (isAutoScrolling) window.scrollBy(0, 1);
    }, 40);
}

function toggleAutoScroll() {
    isAutoScrolling = !isAutoScrolling;
    document.getElementById("btnScroll").innerText = isAutoScrolling ? "Pause" : "Play";
}

function toggleMute() {
    const music = document.getElementById("bgMusic");
    isMuted = !isMuted;
    music.muted = isMuted;
    document.getElementById("btnMute").innerText = isMuted ? "Unmute" : "Mute";
}

function copyNorek() {
    navigator.clipboard.writeText("1114448887");
    alert("Copied!");
}

function kirimRSVP() {
    const nama = document.getElementById("namaTamu").value;
    const list = document.getElementById("listUcapan");
    if(nama) {
        list.innerHTML = `<div class="guest-item"><strong>${nama}</strong><br>${document.getElementById("pesanTamu").value}</div>` + list.innerHTML;
        document.getElementById("rsvpForm").reset();
    }
}

// Guest Name URL
const nameParam = new URLSearchParams(window.location.search).get('to');
if(nameParam) document.getElementById("guest-name").innerText = nameParam.replace(/-/g, ' ');