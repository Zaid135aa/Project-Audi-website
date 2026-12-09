
const contactForm = document.querySelector(".contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const message = document.querySelector("#form-message");

        message.textContent = "Bedankt voor je bericht!";

        contactForm.reset();
    });
}
