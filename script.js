
// ================= DARK / LIGHT MODE TOGGLE =================

// Find the theme toggle button
const themeToggle = document.getElementById("theme-toggle");

// Retrieve the previously saved theme
const savedTheme = localStorage.getItem("theme");

// Apply the saved theme when the page loads
if (savedTheme === "light") {
    document.body.classList.add("light-mode");
}

// Update the button based on the selected theme
function updateThemeButton() {

    const isLightMode =
        document.body.classList.contains("light-mode");

    if (isLightMode) {

        themeToggle.textContent = "🌙 Dark Mode";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );

    } else {

        themeToggle.textContent = "☀️ Light Mode";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );

    }
}

// Set initial button appearance
updateThemeButton();

// Switch themes when clicked
themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    // Determine current theme
    const currentTheme =
        document.body.classList.contains("light-mode")
            ? "light"
            : "dark";

    // Save theme preference
    localStorage.setItem("theme", currentTheme);

    // Refresh button label
    updateThemeButton();

});


// ================= CONTACT FORM VALIDATION =================

// Find form elements
const contactForm = document.getElementById("contact-form");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const formFeedback = document.getElementById("form-error");


// Handle contact form submission
contactForm.addEventListener("submit", function (event) {

    // Prevent default form submission
    event.preventDefault();

    // Clear previous messages
    formFeedback.textContent = "";
    formFeedback.classList.remove("success");

    // Get input values and remove unnecessary spaces
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    // Create an array for validation errors
    let errors = [];


    // Validate name
    if (name === "") {

        errors.push("Name cannot be empty.");

    }


    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        errors.push("Please enter a valid email address.");

    }


    // Validate message length
    if (message.length < 10) {

        errors.push(
            "Message must contain at least 10 characters."
        );

    }


    // Display errors if validation fails
    if (errors.length > 0) {

        formFeedback.textContent = errors.join(" ");

        return;

    }


    // If all validation checks pass
    alert("Message sent successfully!");

    // Reset form fields
    contactForm.reset();

    // Display success feedback
    formFeedback.textContent =
        "Your message passed validation!";

    formFeedback.classList.add("success");

});
