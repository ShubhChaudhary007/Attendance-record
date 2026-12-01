// List of students. Each one looks like: { name: "Rahul", status: "none" }
// status can be "none", "present" or "absent"
let students = JSON.parse(localStorage.getItem("students")) || [];

const nameInput = document.getElementById("name");
const errorText = document.getElementById("error");

// Show today's date in the top bar
document.getElementById("today").textContent = new Date().toLocaleDateString("en-IN", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric"
});

// Add a new student
function addStudent() {
  const name = nameInput.value.trim();

  if (name === "") {
    errorText.textContent = "Please enter a student name.";
    return;
  }

  students.push({ name: name, status: "none" });
  nameInput.value = "";
  errorText.textContent = "";
  showStudents();
}

// Mark Present or Absent
function mark(index, status) {
  students[index].status = status;
  showStudents();
}

// Remove a student
function removeStudent(index) {
  students.splice(index, 1);
  showStudents();
}

// Draw the list and update the counts
function showStudents() {
  const list = document.getElementById("list");
  list.innerHTML = "";

  let present = 0;
  let absent = 0;

  students.forEach(function (student, i) {
    if (student.status === "present") present++;
    if (student.status === "absent") absent++;

    const label = { none: "Not marked", present: "Present", absent: "Absent" }[student.status];

    // Build the row with textContent for the name so it is safe
    const row = document.createElement("div");
    row.className = "student";
    row.innerHTML = `
      <div class="student-left">
        <div class="avatar">${student.name.charAt(0).toUpperCase()}</div>
        <div>
          <div class="student-name"></div>
          <span class="badge ${student.status}">${label}</span>
        </div>
      </div>
      <div class="actions">
        <button class="present-btn ${student.status === "present" ? "on" : ""}" onclick="mark(${i}, 'present')">Present</button>
        <button class="absent-btn ${student.status === "absent" ? "on" : ""}" onclick="mark(${i}, 'absent')">Absent</button>
        <button class="remove-btn" onclick="removeStudent(${i})">Remove</button>
      </div>
    `;
    row.querySelector(".student-name").textContent = student.name;
    list.appendChild(row);
  });

  document.getElementById("total").textContent = students.length;
  document.getElementById("present").textContent = present;
  document.getElementById("absent").textContent = absent;
  document.getElementById("empty").style.display = students.length === 0 ? "block" : "none";

  localStorage.setItem("students", JSON.stringify(students));
}

// Press Enter to add
nameInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter") addStudent();
});

showStudents();
