// Global Variables
let scannedStudent = "";
let attendanceList = [];

// -------------------- LOGIN FUNCTION --------------------
function login() {
    let name = document.getElementById("teacherName").value;
    let password = document.getElementById("teacherPassword").value;
    let message = document.getElementById("loginMsg");

    // Simple Login (Demo Purpose)
    if (name === "teacher" && password === "1234") {
        document.getElementById("loginSection").style.display = "none";
        document.getElementById("dashboard").style.display = "block";
        document.getElementById("displayName").innerText = name;
        message.innerText = "";
    } else {
        message.innerText = "Invalid Username or Password!";
    }
}

// -------------------- LOGOUT FUNCTION --------------------
function logout() {
    document.getElementById("dashboard").style.display = "none";
    document.getElementById("loginSection").style.display = "block";
    document.getElementById("teacherName").value = "";
    document.getElementById("teacherPassword").value = "";
}
function goHome() {
    window.location.href = "index.html";
}
// -------------------- QR SCANNER --------------------
function onScanSuccess(decodedText) {
    scannedStudent = decodedText;
    document.getElementById("result").innerText = decodedText;
}

function startScanner() {
    let html5QrcodeScanner = new Html5QrcodeScanner(
        "reader",
        { fps: 10, qrbox: 250 }
    );
    html5QrcodeScanner.render(onScanSuccess);
}

// Start scanner automatically when dashboard loads
window.onload = function () {
    startScanner();
    loadAttendance();
};

// -------------------- MARK ATTENDANCE --------------------
function markAttendance() {

    if (scannedStudent === "") {
        alert("Please scan a QR code first!");
        return;
    }

    let today = new Date();
    let date = today.toLocaleDateString();
    let time = today.toLocaleTimeString();

    // Check duplicate
    let duplicate = attendanceList.find(
        record => record.id === scannedStudent && record.date === date
    );

    if (duplicate) {
        alert("Attendance already marked for today!");
        return;
    }

    let record = {
        id: scannedStudent,
        date: date,
        time: time
    };

    attendanceList.push(record);
    localStorage.setItem("attendance", JSON.stringify(attendanceList));

    addRow(record);
    alert("Attendance Marked Successfully!");
}

// -------------------- ADD ROW TO TABLE --------------------
function addRow(record) {
    let table = document.getElementById("attendanceTable");

    let row = `<tr>
                <td>${record.id}</td>
                <td>${record.date}</td>
                <td>${record.time}</td>
              </tr>`;

    table.innerHTML += row;
}

// -------------------- LOAD STORED ATTENDANCE --------------------
function loadAttendance() {
    let storedData = localStorage.getItem("attendance");
    if (storedData) {
        attendanceList = JSON.parse(storedData);
        attendanceList.forEach(record => addRow(record));
    }
}

// -------------------- CLEAR ATTENDANCE --------------------
function clearAttendance() {
    if (confirm("Are you sure you want to clear attendance?")) {
        localStorage.removeItem("attendance");
        attendanceList = [];
        document.getElementById("attendanceTable").innerHTML = "";
    }
}