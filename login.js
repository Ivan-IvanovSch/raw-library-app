const submit = document.getElementById("submit");
const email = document.getElementById("email");
const password = document.getElementById("password");
const error = document.getElementById("error");

submit.addEventListener("click", function(event) {

    event.preventDefault();

    const emailValue = email.value.trim();
    const passwordValue = password.value;

    if (!emailValue || !passwordValue) {
        error.textContent = "All fields are required!";
        error.style.color = "red";
    }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
        error.textContent = "Invalid email address!";
        error.style.color = "red";
    }
    else {
        error.textContent = "Registration successful!";
        error.style.color = "green";
    }
});