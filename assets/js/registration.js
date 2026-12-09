"use strict";

const form = document.getElementById("registerForm");
const firstNameInput = document.getElementById("firstName");
const lastNameInput = document.getElementById("lastName");
const NIMInput = document.getElementById("nim");
const phoneInput = document.getElementById("phone");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const report = document.getElementById("report");
const feedback = document.getElementById("feedback");
const historyList = document.getElementById("history");

function showError(input, errorId, message) {
    const errorText = document.getElementById(errorId);
    errorText.textContent = message;
    errorText.classList.remove("hidden");
    input.classList.remove("border-neutral-800");
    input.classList.add("border-rose-500");
}

function clearError(input, errorId) {
    const errorText = document.getElementById(errorId);
    errorText.textContent = "";
    errorText.classList.add("hidden");
    input.classList.remove("border-rose-500");
    input.classList.add("border-neutral-800");
}

function checkFirstName() {
    const value = firstNameInput.value.trim();
    if (value === "") {
        showError(firstNameInput, "errorFirstName", "First name is required.");
        return false;
    } else if (value.length > 40) {
        showError(firstNameInput, "errorFirstName", "First name must not exceed 40 characters.");
        return false;
    } else {
        clearError(firstNameInput, "errorFirstName");
        return true;
    }
}

function checkLastName() {
    const value = lastNameInput.value.trim();
    if (value === "") {
        showError(lastNameInput, "errorLastName", "Last name is required.");
        return false;
    } else if (value.length > 40) {
        showError(lastNameInput, "errorLastName", "Last name must not exceed 40 characters.");
        return false;
    } else {
        clearError(lastNameInput, "errorLastName");
        return true;
    }
}

function checkNim() {
    const value = NIMInput.value.trim();
    const numberOnly = /^[0-9]+$/;

    if (value === "") {
        showError(NIMInput, "errorNim", "NIM is required.");
        return false;
    } else if (!numberOnly.test(value)) {
        showError(NIMInput, "errorNim", "NIM must contain numbers only.");
        return false;
    } else if (value.length > 7) {
        showError(NIMInput, "errorNim", "NIM must not exceed 7 digits.");
        return false;
    } else {
        clearError(NIMInput, "errorNim");
        return true;
    }
}

function checkPhone() {
    const value = phoneInput.value.trim();
    const numberOnly = /^[0-9]+$/;

    if (value === "") {
        showError(phoneInput, "errorPhone", "Phone number is required.");
        return false;
    } else if (!numberOnly.test(value)) {
        showError(phoneInput, "errorPhone", "Phone number must contain numbers only.");
        return false;
    } else if (value.length > 15) {
        showError(phoneInput, "errorPhone", "Phone number must not exceed 15 digits.");
        return false;
    } else {
        clearError(phoneInput, "errorPhone");
        return true;
    }
}

function checkEmail() {
    const value = emailInput.value.trim();
    const unaiEmail = /^[a-zA-Z0-9.]+@unai\.edu$/;

    if (value === "") {
        showError(emailInput, "errorEmail", "UNAI email is required.");
        return false;
    } else if (!unaiEmail.test(value)) {
        showError(emailInput, "errorEmail", "Must be a valid @unai.edu email (letters, numbers, and dots only).");
        return false;
    } else {
        clearError(emailInput, "errorEmail");
        return true;
    }
}

function checkPassword() {
    const value = passwordInput.value;
    const noSymbolSpace = /^[A-Za-z0-9]+$/;
    const hasUpper = /[A-Z]/;
    const hasLower = /[a-z]/;
    const hasNumber = /[0-9]/;

    if (value === "") {
        showError(passwordInput, "errorPassword", "Password is required.");
        return false;
    } else if (value.length < 8 || value.length > 16) {
        showError(passwordInput, "errorPassword", "Password must be 8 to 16 characters.");
        return false;
    } else if (!noSymbolSpace.test(value)) {
        showError(passwordInput, "errorPassword", "Password must not contain symbols or spaces.");
        return false;
    } else if (!hasUpper.test(value) || !hasLower.test(value) || !hasNumber.test(value)) {
        showError(passwordInput, "errorPassword", "Must include uppercase, lowercase, and a number.");
        return false;
    } else {
        clearError(passwordInput, "errorPassword");
        return true;
    }
}

firstNameInput.addEventListener("input", checkFirstName);
lastNameInput.addEventListener("input", checkLastName);
NIMInput.addEventListener("input", checkNim);
phoneInput.addEventListener("input", checkPhone);
emailInput.addEventListener("input", checkEmail);
passwordInput.addEventListener("input", checkPassword);

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const validFirst = checkFirstName();
    const validLast = checkLastName();
    const validNim = checkNim();
    const validPhone = checkPhone();
    const validEmail = checkEmail();
    const validPassword = checkPassword();

    if (!validFirst || !validLast || !validNim || !validPhone || !validEmail || !validPassword) {
        feedback.textContent = "Please enter valid information!";
        feedback.classList.remove("success");
        feedback.classList.add("error");
        report.classList.add("hidden");
        return;
    }

    const fullName = firstNameInput.value.trim() + " " + lastNameInput.value.trim();
    const NIM = NIMInput.value.trim();
    const phone = phoneInput.value.trim();
    const email = emailInput.value.trim();

    alert("Registration Successful");

    document.getElementById("resultName").textContent = "Name : " + fullName;
    document.getElementById("resultNIM").textContent = "NIM : " + NIM;
    document.getElementById("resultPhone").textContent = "Phone : " + phone;
    document.getElementById("resultEmail").textContent = "Email : " + email;

    report.classList.remove("hidden");

    feedback.textContent = "Registration Completed!";
    feedback.classList.remove("error");
    feedback.classList.add("success");

    const item = document.createElement("li");
    item.textContent = `${fullName} (${NIM}) - Phone: ${phone} - Email: ${email}`;
    historyList.prepend(item);
});

form.addEventListener("reset", function () {
    clearError(firstNameInput, "errorFirstName");
    clearError(lastNameInput, "errorLastName");
    clearError(NIMInput, "errorNim");
    clearError(phoneInput, "errorPhone");
    clearError(emailInput, "errorEmail");
    clearError(passwordInput, "errorPassword");

    report.classList.add("hidden");
    feedback.textContent = "";
    feedback.classList.remove("success", "error");
});