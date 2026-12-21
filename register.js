const submit = document.getElementById("submit");
const name = document.getElementById("name");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confPassword = document.getElementById("confPassword");
const error = document.getElementById("error");

submit.addEventListener("click", function(event) {

    event.preventDefault();

    const nameValue = name.value.trim();
    const emailValue = email.value.trim();
    const passwordValue = password.value;
    const confPasswordValue = confPassword.value;

    if (!nameValue || !emailValue || !passwordValue || !confPasswordValue) {
        error.textContent = "All fields are required!";
        error.style.color = "red";
    }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
        error.textContent = "Invalid email address!";
        error.style.color = "red";
    }
    else if (passwordValue.length < 6) {
        error.textContent = "Password must be at least 6 characters long!";
        error.style.color = "red";
    }
    else if (passwordValue !== confPasswordValue) {
        error.textContent = "Passwords do not match!";
        error.style.color = "red";
    }
    else {
        error.textContent = "Registration successful!";
        error.style.color = "green";
    }
});