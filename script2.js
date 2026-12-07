// Mobile Menu
function toggleMenu() {

    const menu = document.getElementById("menu");

    menu.classList.toggle("show");

}

// Appointment Form
const form = document.getElementById("bookingForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const service = document.getElementById("service").value;

    document.getElementById("result").innerText =
        "Thank you " + name +
        "! Your " + service +
        " appointment enquiry has been submitted.";

    form.reset();

});

// Current Year
document.getElementById("year").innerText =
    new Date().getFullYear();

