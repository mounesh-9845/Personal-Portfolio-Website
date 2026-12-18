
const form = document.getElementById("applicationForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Generate unique application ID
    const applicationID =
        "APP" + Date.now().toString().slice(-8);

    // Display application success message
    document.getElementById("applicationID").textContent =
        "Your Application ID: " + applicationID;

    document.getElementById("success").style.display = "block";

    // Hide form after submission
    form.style.display = "none";

    // Scroll to success message
    document.getElementById("success").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});
