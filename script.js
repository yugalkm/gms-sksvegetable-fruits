

const enquiryForm = document.getElementById("enquiryForm");

enquiryForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!enquiryForm.checkValidity()) {
        enquiryForm.reportValidity();
        return;
    }

    const inputs = enquiryForm.querySelectorAll("input, select, textarea");
    let messageText = "*New Enquiry - GMS & SKS*\n\n";

    inputs.forEach(function(field) {
        if (field.value.trim() !== "" && field.type !== "submit") {
            let label = field.name || field.placeholder || field.id || "Detail";
            messageText += "*" + label + ":* " + field.value.trim() + "\n";
        }
    });

    const whatsappNumber = "918608444396";
    const url = "https://whatsapp.com" + whatsappNumber + "&text=" + encodeURIComponent(messageText);

    enquiryForm.reset();
    window.location.href = url;
});

    inputs.forEach(function(field) {
        if (field.value.trim() !== "" && field.type !== "submit") {
            let label = field.name || field.placeholder || field.id || "Detail";
            messageText += "*" + label + ":* " + encodeURIComponent(field.value.trim()) + "%0A";
        }
    });

    const whatsappNumber = "918608444396"; // உங்கள் WhatsApp எண்
    const url = "https://wa.me" + whatsappNumber + "?text=" + messageText;


    window.open(url, "_blank");
    enquiryForm.reset(); 
