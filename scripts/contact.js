const contactForm = document.querySelector("form");
const contactSection = document.querySelector(".contact");

function submitForm(event) {
  event.preventDefault();

  contactSection.innerHTML = `
        <h2>Thank you for your message!</h2>
    `;
}

contactForm.addEventListener("submit", submitForm);
