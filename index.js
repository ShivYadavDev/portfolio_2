
// Mobile Navigation
function toggleMenu() {

    const navLinks = document.getElementById("navLinks");

    navLinks.classList.toggle("active");
}


// Contact Form
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    const message = document.getElementById("message").value;

    document.getElementById("formMessage").innerText =
        "Thank you " + name + "! Your message was entered successfully.";

    contactForm.reset();

});
