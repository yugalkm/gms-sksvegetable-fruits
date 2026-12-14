

const enquiryForm = document.getElementById("enquiryForm");

enquiryForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!enquiryForm.checkValidity()) {
        enquiryForm.reportValidity();
        return;
    }

    alert("Form design is working. Connect an enquiry service to receive customer details.");

});
