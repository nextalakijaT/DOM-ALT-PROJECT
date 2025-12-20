let students = [];

const fullNameInput = document.getElementById("studentName");
const gradeInput = document.getElementById("gradeInput");
const addBtn = document.getElementById("addBtn");
const tableBody = document.getElementById("studentTableBody");
const averageScoreDisplay = document.getElementById("averageScore");

//Event listener for the Add Student button
addBtn.addEventListener("click", function() {
    
    //Values typed in by the user
    const fullName = fullNameInput.value.trim();
    const nameParts = fullName.split(" ");
    const gradeValue = Number(gradeInput.value);

    //Validation
  

if (fullName === "" || nameParts.length < 2) {
    alert("Please enter both first and last name!");
    return;
}

    if (gradeValue < 0 || gradeValue > 100 || gradeInput.value === "") {
        alert("Please enter a grade between 0 and 100!");
        return;
    }

    //Student Object
    const newStudent = {
        id: Date.now(),
        name: fullName,
        grade: gradeValue
    };

    students.push(newStudent);

    fullNameInput.value = "";
    gradeInput.value = "";

    displayStudents();
    calculateAverage();
});

//DOM Manipulation
function displayStudents() {
    tableBody.innerHTML = "";
    students.forEach(function(student) {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.grade}</td>
            <td>
                <button onclick="deleteStudent(${student.id})" style="background-color:black">Delete</button>
            </td>
        `;

        // Add the new row to the table body
        tableBody.appendChild(row);
    });
}

// Calculating Average Grade
function calculateAverage() {
    let totalScore = 0;

    // If there are no students, the average is 0
    if (students.length === 0) {
        averageScoreDisplay.textContent = "0";
        return;
    }

    // Loop through students to add up all grades
    students.forEach(function(student) {
        totalScore = totalScore + student.grade;
    });

    // Calculate average (Total / Count)
    const average = totalScore / students.length;

    // Display it (toFixed(2) rounds it to 2 decimal places)
    averageScoreDisplay.textContent = average.toFixed(2);
}

//Function to delete a student by ID
window.deleteStudent = function(idToDelete) {
    students = students.filter(function(student) {
        return student.id !== idToDelete;
    });

    // Function to refresh the display and average
    displayStudents();
    calculateAverage();
};