// Select form and inputs
const form = document.querySelector(".join-form form");
const nameInput = form.querySelector("input[type='text']");
const emailInput = form.querySelector("input[type='email']");
const phoneInput = form.querySelector("input[type='tel']");
const interestSelect = form.querySelector("select");

// Helper functions
function showError(input, message) {
    const error = input.nextElementSibling;
    if (!error) return;
    error.textContent = message;
    error.style.display = "block";
}

function clearError(input) {
    const error = input.nextElementSibling;
    if (!error) return;
    error.style.display = "none";
}

// Email regex
function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

// Phone regex (digits only)
function isValidPhone(value) {
    return /^\d{1,10}$/.test(value); // 1 to 10 digits
}

// ===================== LIVE VALIDATION ===================== //

// Name: clear error while typing
nameInput.addEventListener("input", function () {
    if (nameInput.value.trim() !== "") clearError(nameInput);
});

// Email: live format validation
emailInput.addEventListener("input", function () {
    const value = emailInput.value.trim();
    if (value === "") {
        clearError(emailInput);
    } else if (!isValidEmail(value)) {
        showError(emailInput, "Please enter a valid email address.");
    } else {
        clearError(emailInput);
    }
});

// Phone: live validation & max 10 digits
phoneInput.addEventListener("input", function () {
    let value = phoneInput.value;

    // Remove non-digit characters
    value = value.replace(/\D/g, "");

    // Limit to 10 digits
    if (value.length > 10) value = value.slice(0, 10);

    phoneInput.value = value; // update input

    if (value !== "" && !isValidPhone(value)) {
        showError(phoneInput, "Phone number must contain only numbers (max 10 digits). Do not enter country code.");
    } else {
        clearError(phoneInput);
    }
});

// Interest: clear error on change
interestSelect.addEventListener("change", function () {
    if (interestSelect.value !== "Select an option") clearError(interestSelect);
});

// ===================== SUBMIT VALIDATION ===================== //

form.addEventListener("submit", function (e) {
    e.preventDefault();
    let valid = true;

    // Name
    if (nameInput.value.trim() === "") {
        showError(nameInput, "Name is required!");
        valid = false;
    }

    // Email
    const emailValue = emailInput.value.trim();
    if (emailValue === "") {
        showError(emailInput, "Email is required!");
        valid = false;
    } else if (!isValidEmail(emailValue)) {
        showError(emailInput, "Please enter a valid email address.");
        valid = false;
    }

    // Phone (optional)
    const phoneValue = phoneInput.value.trim();
    if (phoneValue !== "" && !isValidPhone(phoneValue)) {
        showError(phoneInput, "Phone number must contain only numbers (max 10 digits). Do not enter country code.");
        valid = false;
    }

    // Interest
    if (interestSelect.value === "Select an option") {
        showError(interestSelect, "Please select an option.");
        valid = false;
    }

    // Submit success
    if (valid) {
        alert("Thank you for joining! We will contact you soon.");
        form.reset();
    }
});
