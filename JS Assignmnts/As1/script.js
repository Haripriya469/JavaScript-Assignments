document.addEventListener("DOMContentLoaded", function () {
    document.getElementById("loginForm").addEventListener("submit", function (event) {
        let username = document.getElementById("username").value;
        let password = document.getElementById("password").value;
        if (username === "") {
            alert("Username is mandatory");
            event.preventDefault();
            return;
        }
        if (username.length > 50) {
            alert("Username cannot exceed 50 characters");
            event.preventDefault();
            return;
        }
        if (password === "") {
            alert("Password is mandatory");
            event.preventDefault();
            return;
        }
        if (password.length > 50) {
            alert("Password cannot exceed 50 characters");
            event.preventDefault();
            return;
        }
        alert("Login Successful");
    });
});