
function checkLogin() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "admin" && password === "12345") {

        document.getElementById("loginMessage").innerHTML =
        "Login Valid!";

        document.getElementById("loginMessage").style.color = "green";

    } else {

        document.getElementById("loginMessage").innerHTML =
        "Invalid Username or Password!";

        document.getElementById("loginMessage").style.color = "red";
    }
}


// Registration Validation

document.getElementById("registerForm").addEventListener("submit",
function(e) {

    e.preventDefault();

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    let age = Number(document.getElementById("age").value);
    let phone = document.getElementById("phone").value;

    let message = document.getElementById("message");

    // Username and Password Validation

    if (username !== "admin" || password !== "12345") {
        alert("Invalid Username or Password!");
        return;
    }

    // Age Validation

    if (age <= 0 || age >= 30) {
        alert("Age must be below 30!");
        return;
    }

    // Phone Validation

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Phone number must contain exactly 10 digits!");
        return;
    }

    // Registration Successful

    message.innerHTML = "Registration Successful!";
    message.style.color = "green";

    alert("Student Registered Successfully!");

    document.getElementById("registerForm").reset();

});
