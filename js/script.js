// 1. Welcome Button

const welcomeBtn = document.getElementById("welcomeBtn");

welcomeBtn.addEventListener("click", function() {

    alert("Welcome to ManaPlay Arena! Enjoy Gaming!");

});


// 2. Tournament Status Update

const tournamentBtn = document.getElementById("tournamentBtn");

tournamentBtn.addEventListener("click", function() {

    document.getElementById("tournamentStatus").textContent =
    "Next Tournament: Valorant Campus Championship! Registration starts soon.";

});


// 3. Contact Form Validation

const form = document.getElementById("enquiryForm");

form.addEventListener("submit", function(event) {

    // Prevent page reload
    event.preventDefault();

    // Get form values
    const name = document.getElementById("fullName").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    const result = document.getElementById("formMessage");

    // Check empty fields
    if (name === "" || email === "" || message === "") {

        result.textContent = "Please fill all the fields.";

    } else {

        result.textContent =
        "Thank you " + name +
        "! Your gaming slot enquiry has been received.";

        form.reset();

    }

});


// 4. Light and Dark Mode Toggle

const themeButton = document.getElementById("themeToggle");

themeButton.addEventListener("click", function() {

    document.body.classList.toggle("light-theme");

});


// 5. Display Current Year

document.getElementById("currentYear").textContent =
new Date().getFullYear();