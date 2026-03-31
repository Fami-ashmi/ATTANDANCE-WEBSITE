// Show Welcome Message when page loads
window.onload = function () {
    showDateTime();
    highlightMenu();
    welcomeMessage();
};

// Welcome Alert
function welcomeMessage() {
    console.log("Welcome to QR Attendance System");
}

// Display Live Date and Time
function showDateTime() {
    let footer = document.querySelector("footer");

    setInterval(function () {
        let now = new Date();
        footer.innerHTML = "© 2026 QR Attendance System | " + now.toLocaleString();
    }, 1000);
}

// Highlight Active Navigation Link
function highlightMenu() {
    let links = document.querySelectorAll("nav a");

    links.forEach(function (link) {
        link.addEventListener("click", function () {
            links.forEach(l => l.classList.remove("active"));
            this.classList.add("active");
        });
    });
}

// Redirect Functions (Optional if using buttons with onclick)
function goToStudent() {
    window.location.href = "index.html";
}

function goToAdmin() {
    window.location.href = "admin.html";
}