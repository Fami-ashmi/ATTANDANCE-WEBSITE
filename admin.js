function adminLogin() {

    let username = document.getElementById("adminUsername").value;
    let password = document.getElementById("adminPassword").value;
    let message = document.getElementById("loginMessage");

    // Demo Admin Credentials
    if (username === "admin" && password === "admin123") {
        alert("Login Successful!");
        window.location.href = "admin-dashboard.html"; // Next page
    } else {
        message.innerText = "Invalid Admin Username or Password!";
    }
}
 function goHome() {
    window.location.href = "index.html";
 }
