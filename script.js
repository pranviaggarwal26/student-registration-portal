
const registrationForm = document.getElementById("registrationForm");
const errorMessage = document.getElementById("errorMessage");
const successMessage = document.getElementById("successMessage");
const registerAgain = document.getElementById("registerAgain");

registrationForm.addEventListener("submit", function(event) {
    event.preventDefault();

    // Get values from input fields
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const course = document.getElementById("course").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    // Clear previous error
    errorMessage.textContent = "";

    // Validate name
    if (name.length < 3) {
        errorMessage.textContent = "Please enter a valid name (at least 3 characters).";
        return;
    }

    // Validate mobile number
    // if (!/^\d{10}$/.test(mobile)) {
    errorMessage.textContent = "Please enter a valid 10-digit mobile number.";
    return;
}


    // Validate course
    if (course === "") {
        errorMessage.textContent = "Please select a course.";
        return;
    }

    // Validate password length
    if (password.length < 8) {
        errorMessage.textContent = "Password must contain at least 8 characters.";
        return;
    }

    // Check password confirmation
    if (password !== confirmPassword) {
        errorMessage.textContent = "Passwords do not match. Please try again.";
        return;
    }

    // Check gender selection
    const selectedGender = document.querySelector('input[name="gender"]:checked');

    if (!selectedGender) {
        errorMessage.textContent = "Please select your gender.";
        return;
    }

    // If all validations pass
    registrationForm.classList.add("hidden");
    successMessage.classList.remove("hidden");
});

// Register another student
registerAgain.addEventListener("click", function() {
    registrationForm.reset();
    registrationForm.classList.remove("hidden");
    successMessage.classList.add("hidden");
    errorMessage.textContent = "";
});
