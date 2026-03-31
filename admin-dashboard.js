let students = [];

// Load students on page open
window.onload = function () {
    loadStudents();
};

function loadStudents() {
    let storedData = localStorage.getItem("students");

    if (storedData) {
        students = JSON.parse(storedData);
        displayStudents();
    }
}

function displayStudents() {
    let table = document.getElementById("studentTable");
    table.innerHTML = "";

    students.forEach((student, index) => {
        let row = `
            <tr>
                <td>${student.name}</td>
                <td>${student.id}</td>
                <td>${student.email}</td>
                <td>${student.department}</td>
                <td>${student.year}</td>
                <td>
                    <button class="edit-btn" onclick="editStudent(${index})">Edit</button>
                    <button class="delete-btn" onclick="deleteStudent(${index})">Remove</button>
                </td>
            </tr>
        `;
        table.innerHTML += row;
    });
}

function deleteStudent(index) {
    if (confirm("Are you sure you want to remove this student?")) {
        students.splice(index, 1);
        localStorage.setItem("students", JSON.stringify(students));
        displayStudents();
    }
}

function editStudent(index) {
    let student = students[index];

    let newName = prompt("Edit Name:", student.name);
    let newEmail = prompt("Edit Email:", student.email);
    let newDept = prompt("Edit Department:", student.department);
    let newYear = prompt("Edit Year:", student.year);

    if (newName && newEmail && newDept && newYear) {
        students[index] = {
            ...student,
            name: newName,
            email: newEmail,
            department: newDept,
            year: newYear
        };

        localStorage.setItem("students", JSON.stringify(students));
        displayStudents();
    }
}

function goBack() {
    window.location.href = "admin.html";
    
}