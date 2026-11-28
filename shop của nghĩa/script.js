
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("formMessage").textContent =
        "Cảm ơn bạn! Hữu Nghĩa đã nhận được lời nhắn.";

    contactForm.reset();
});
