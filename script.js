
const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("message").textContent =
        "Thank you! Your message was received in this demo.";

    form.reset();
});
