// Password Show / Hide

let password = document.getElementById("password");
let toggle = document.getElementById("togglePassword");

toggle.addEventListener("click", function () {

    if (password.type === "password") {
        password.type = "text";
        toggle.innerText = "Hide";
    }
    else {
        password.type = "password";
        toggle.innerText = "Show";
    }

});


// Login Form Validation

let form = document.getElementById("loginForm");
let message = document.getElementById("message");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    let email = document.getElementById("email").value;
    let pass = password.value;

    if (email === "" || pass === "") {
        message.style.color = "red";
        message.innerText = "Please fill all the fields.";

    }
    else {

        message.style.color = "green";
        message.innerText = "Login form submitted successfully!";

    }

});
