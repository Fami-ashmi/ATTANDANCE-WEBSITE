// =============================
// QR Attendance System Script
// =============================

// Load stored attendance from LocalStorage
let attendanceSet = new Set(
    JSON.parse(localStorage.getItem("attendance")) || []
);

// =============================
// 1️⃣ Generate QR Code (Student)
// =============================
function generateQR() {

    let nameInput = document.getElementById("studentName");

    if (!nameInput || nameInput.value.trim() === "") {
        alert("Please enter student name");
        return;
    }

    let name = nameInput.value.trim();

    let qrContainer = document.getElementById("qrcode");
    qrContainer.innerHTML = "";

    new QRCode(qrContainer, {
        text: name,
        width: 200,
        height: 200
    });
}


// =============================
// 2️⃣ On QR Scan Success (Teacher)
// =============================
function onScanSuccess(decodedText) {

    if (!attendanceSet.has(decodedText)) {

        attendanceSet.add(decodedText);

        // Save to LocalStorage
        localStorage.setItem(
            "attendance",
            JSON.stringify([...attendanceSet])
        );

        // Add to attendance list
        let list = document.getElementById("attendanceList");

        if (list) {
            let li = document.createElement("li");
            li.textContent = decodedText + " - Present";
            list.appendChild(li);
        }

    } else {
        alert("Attendance already marked for " + decodedText);
    }
}


// =============================
// 3️⃣ Load Attendance on Page Load
// =============================
window.onload = function () {

    let list = document.getElementById("attendanceList");

    if (list) {
        attendanceSet.forEach(student => {
            let li = document.createElement("li");
            li.textContent = student + " - Present";
            list.appendChild(li);
        });
    }

    // Initialize QR Scanner if scanner element exists
    if (document.getElementById("reader")) {

        let scanner = new Html5QrcodeScanner("reader", {
            fps: 10,
            qrbox: 250
        });

        scanner.render(onScanSuccess);
    }
};


// =============================
// 4️⃣ Clear Attendance
// =============================
function clearAttendance() {

    localStorage.removeItem("attendance");
    attendanceSet.clear();

    let list = document.getElementById("attendanceList");
    if (list) {
        list.innerHTML = "";
    }

    alert("Attendance Cleared Successfully!");
}