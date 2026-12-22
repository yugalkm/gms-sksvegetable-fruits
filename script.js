

// Mobile Menu Toggle
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}

// WhatsApp Enquiry Form
const enquiryForm = document.getElementById("enquiryForm");

if (enquiryForm) {
    enquiryForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const requirement = document.getElementById("requirement").value;
        const quantity = document.getElementById("quantity").value.trim() || "Not specified";
        const message = document.getElementById("message").value.trim() || "No additional message";

        const text = `*New Enquiry - GMS & SKS*\n\n` +
                     `*Name:* ${name}\n` +
                     `*Phone:* ${phone}\n` +
                     `*Requirement:* ${requirement}\n` +
                     `*Quantity:* ${quantity}\n` +
                     `*Message:* ${message}`;

        const whatsappNumber = "91" + "8608444396";
        const whatsappUrl = "https://whatsapp.com" + whatsappNumber + "&text=" + encodeURIComponent(text);


        window.open(whatsappUrl, "_blank");
        enquiryForm.reset();
    });
}
