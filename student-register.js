function registerStudent(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let id = document.getElementById("studentId").value;
    let email = document.getElementById("email").value;
    let dept = document.getElementById("department").value;
    let year = document.getElementById("year").value;

    let student = {
        name: name,
        id: id,
        email: email,
        department: dept,
        year: year
    };

    let students = JSON.parse(localStorage.getItem("students")) || [];

    // Check duplicate ID
    let duplicate = students.find(s => s.id === id);

    if (duplicate) {
        document.getElementById("message").style.color = "red";
        document.getElementById("message").innerText = "Student ID already registered!";
        return;
    }

    students.push(student);
    localStorage.setItem("students", JSON.stringify(students));

    document.getElementById("message").style.color = "green";
    document.getElementById("message").innerText = "Student Registered Successfully!";

    document.querySelector("form").reset();
}

function goHome() {
    window.location.href = "index.html";
}