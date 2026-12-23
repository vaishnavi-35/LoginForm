

const loginform = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const showPassword = document.getElementById("showPassword");
const message = document.getElementById("message");



showPassword.addEventListener("change", function () {

    if (this.checked) {
        passwordInput.type = "text";
    } else {
        passwordInput.type = "password";
    }

});


loginform.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value;

  
    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const passwordPattern =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    
    if (!emailPattern.test(email)) {

        message.textContent = "Please enter a valid email address!";
        message.className = "error";

    }

    

    else if (!passwordPattern.test(password)) {

        message.textContent =
            "Password must contain 8 characters, uppercase, lowercase, number and special character!";

        message.className = "error";

    }

   

    else {

        message.textContent = "Login Successful!";

        message.className = "success";

        loginform.reset();

        password.type = "password";

    }

});