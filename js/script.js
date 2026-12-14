// 1. Welcome alert: runs when the "Squad Welcome" button is clicked
const welcomeBtn = document.getElementById("welcomeBtn");
welcomeBtn.addEventListener("click", function () {
  alert("Welcome to ManaPlay Arena, gamer! Grab your squad.");
});

// 2. Change paragraph text: "Check Next Tournament" updates #tournamentStatus
const statusBtn = document.getElementById("statusBtn");
const statusText = document.getElementById("tournamentStatus");
const tournaments = [
  "🟢 NEXT: FIFA 24 Duo Showdown, Saturday 6 PM",
  "🟡 NEXT: BGMI Squad Clash, Sunday 4 PM",
  "🔴 LIVE: Valorant Campus Cup, Round 2 in progress"
];
let current = 0; // which message we are showing
statusBtn.addEventListener("click", function () {
  current = (current + 1) % tournaments.length; // go to next, loop back to 0
  statusText.textContent = tournaments[current];
});

// 3. Enquiry form: check fields and show a confirmation (nothing is sent)
const form = document.getElementById("enquiryForm");
const formMsg = document.getElementById("formMsg");
form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading
  const name = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    formMsg.textContent = "Please fill in your name, email and message.";
    formMsg.className = "error";
  } else if (!email.includes("@")) {
    formMsg.textContent = "Please enter a valid email address.";
    formMsg.className = "error";
  } else {
    formMsg.textContent = "Slot request received, " + name + "! We will confirm on " + email + " soon.";
    formMsg.className = "";
    form.reset();
  }
});

// 4. Light / dark theme toggle
const themeBtn = document.getElementById("themeBtn");
themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("light-theme");
  const isLight = document.body.classList.contains("light-theme");
  themeBtn.textContent = isLight ? "🌙 Dark" : "☀ Light";
});

// 5. Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// 6. 3D tilt: cards and gallery photos lean towards the mouse
const tiltItems = document.querySelectorAll(".card, .gallery img");
tiltItems.forEach(function (item) {
  item.addEventListener("mousemove", function (event) {
    const box = item.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;  // -0.5 to 0.5
    const y = (event.clientY - box.top) / box.height - 0.5;
    // mouse on the right side -> rotate around Y; mouse low -> rotate around X
    item.style.transform = "rotateX(" + (-y * 14) + "deg) rotateY(" + (x * 14) + "deg) scale(1.03)";
  });
  item.addEventListener("mouseleave", function () {
    item.style.transform = ""; // back to normal
  });
});