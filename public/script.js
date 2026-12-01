
const form = document.getElementById("studentForm");
const message = document.getElementById("message");
const studentList = document.getElementById("studentList");

// Get students from backend
async function loadStudents() {

    try {
        const response = await fetch("/students");
        const students = await response.json();

        studentList.innerHTML = "";

        students.forEach(student => {
            const li = document.createElement("li");

            li.textContent =
                student.name + " - " +
                student.email + " - " +
                student.course;

            studentList.appendChild(li);
        });

    } catch (error) {
        message.textContent = "Unable to load students.";
    }
}

// Submit registration form
form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const student = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        course: document.getElementById("course").value
    };

    try {

        const response = await fetch("/register", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(student)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        message.textContent = result.message;

        form.reset();

        loadStudents();

    } catch (error) {

        message.textContent = error.message;

    }

});

// Load students when page opens
loadStudents();
