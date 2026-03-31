let qr;

function generateQR() {
    let name = document.getElementById("studentName").value;
    let id = document.getElementById("studentId").value;

    if (name === "" || id === "") {
        alert("Please enter Name and Student ID");
        return;
    }

    let qrData = id;  // Only ID will be scanned by teacher

    document.getElementById("qrcode").innerHTML = "";

    qr = new QRCode(document.getElementById("qrcode"), {
        text: qrData,
        width: 200,
        height: 200
    });

    document.getElementById("downloadBtn").style.display = "block";
}

function downloadQR() {
    let img = document.querySelector("#qrcode img");
    let link = document.createElement("a");
    link.href = img.src;
    link.download = "Student_QR.png";
    link.click();
}

function goHome() {
    window.location.href = "index.html";
}
function goStudent(){
    window.location.href ="student_dashboard.html";
}