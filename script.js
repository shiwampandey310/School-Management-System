
// =================================
// SCHOOL MANAGEMENT SYSTEM
// =================================

// Load saved data from LocalStorage

let students = JSON.parse(localStorage.getItem("students")) || [];
let teachers = JSON.parse(localStorage.getItem("teachers")) || [];
let fees = JSON.parse(localStorage.getItem("fees")) || [];
let notices = JSON.parse(localStorage.getItem("notices")) || [];
let attendance = JSON.parse(localStorage.getItem("attendance")) || {};

// Save data
function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

// Safe HTML display
function safe(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// =================================
// NAVIGATION
// =================================

function showPage(page, element) {
    document.querySelectorAll(".page").forEach(section => {
        section.classList.remove("active-page");
    });

    document.getElementById(page).classList.add("active-page");

    document.querySelectorAll(".sidebar li").forEach(item => {
        item.classList.remove("active");
    });

    if (element) element.classList.add("active");

    document.getElementById("pageTitle").innerText =
        page.charAt(0).toUpperCase() + page.slice(1);

    refreshAll();
}

// =================================
// STUDENT MANAGEMENT
// =================================

function openStudentForm() {
    document.getElementById("studentForm").classList.remove("hidden");
    document.getElementById("studentFormTitle").innerText = "Add New Student";
}

function closeStudentForm() {
    document.getElementById("studentForm").classList.add("hidden");
    document.getElementById("editStudentId").value = "";
    document.getElementById("studentName").value = "";
    document.getElementById("studentClass").value = "";
    document.getElementById("studentPhone").value = "";
}

function saveStudent() {

    let id = document.getElementById("editStudentId").value;
    let name = document.getElementById("studentName").value.trim();
    let studentClass = document.getElementById("studentClass").value.trim();
    let phone = document.getElementById("studentPhone").value.trim();

    if (!name || !studentClass || !phone) {
        alert("Please fill all student details!");
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Enter a valid 10-digit phone number!");
        return;
    }

    if (id) {
        let student = students.find(s => s.id === id);

        if (student) {
            student.name = name;
            student.studentClass = studentClass;
            student.phone = phone;
        }
    } else {
        students.push({
            id: "STU" + Date.now(),
            name: name,
            studentClass: studentClass,
            phone: phone
        });
    }

    saveData("students", students);
    closeStudentForm();
    refreshAll();

    alert("Student saved successfully!");
}

function renderStudents() {

    let search = document.getElementById("studentSearch")
        .value.toLowerCase();

    let filtered = students.filter(student =>
        student.name.toLowerCase().includes(search) ||
        student.studentClass.toLowerCase().includes(search) ||
        student.id.toLowerCase().includes(search)
    );

    document.getElementById("studentTable").innerHTML =
        filtered.length ? filtered.map(student => `
            <tr>
                <td>${safe(student.id)}</td>
                <td>${safe(student.name)}</td>
                <td>${safe(student.studentClass)}</td>
                <td>${safe(student.phone)}</td>
                <td>
                    <button class="edit"
                        onclick="editStudent('${safe(student.id)}')">
                        Edit
                    </button>
                    <button class="delete"
                        onclick="deleteStudent('${safe(student.id)}')">
                        Delete
                    </button>
                </td>
            </tr>
        `).join("") :
        `<tr><td colspan="5">No students found.</td></tr>`;
}

function editStudent(id) {

    let student = students.find(s => s.id === id);

    if (!student) return;

    openStudentForm();

    document.getElementById("studentFormTitle").innerText =
        "Edit Student";

    document.getElementById("editStudentId").value = student.id;
    document.getElementById("studentName").value = student.name;
    document.getElementById("studentClass").value = student.studentClass;
    document.getElementById("studentPhone").value = student.phone;
}

function deleteStudent(id) {

    if (!confirm("Are you sure you want to delete this student?")) return;

    students = students.filter(student => student.id !== id);

    saveData("students", students);

    refreshAll();
}

// =================================
// TEACHER MANAGEMENT
// =================================

function openTeacherForm() {
    document.getElementById("teacherForm").classList.remove("hidden");
}

function closeTeacherForm() {
    document.getElementById("teacherForm").classList.add("hidden");
    document.getElementById("teacherName").value = "";
    document.getElementById("teacherSubject").value = "";
    document.getElementById("teacherPhone").value = "";
}

function saveTeacher() {

    let name = document.getElementById("teacherName").value.trim();
    let subject = document.getElementById("teacherSubject").value.trim();
    let phone = document.getElementById("teacherPhone").value.trim();

    if (!name || !subject || !phone) {
        alert("Please fill all teacher details!");
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Enter a valid 10-digit phone number!");
        return;
    }

    teachers.push({
        id: "TCH" + Date.now(),
        name: name,
        subject: subject,
        phone: phone
    });

    saveData("teachers", teachers);
    closeTeacherForm();
    refreshAll();

    alert("Teacher added successfully!");
}

function renderTeachers() {

    document.getElementById("teacherTable").innerHTML =
        teachers.length ? teachers.map(teacher => `
            <tr>
                <td>${safe(teacher.id)}</td>
                <td>${safe(teacher.name)}</td>
                <td>${safe(teacher.subject)}</td>
                <td>${safe(teacher.phone)}</td>
                <td>
                    <button class="delete"
                        onclick="deleteTeacher('${safe(teacher.id)}')">
                        Delete
                    </button>
                </td>
            </tr>
        `).join("") :
        `<tr><td colspan="5">No teachers added yet.</td></tr>`;
}

function deleteTeacher(id) {

    if (!confirm("Delete this teacher?")) return;

    teachers = teachers.filter(t => t.id !== id);

    saveData("teachers", teachers);
    refreshAll();
}

// =================================
// ATTENDANCE MANAGEMENT
// =================================

function renderAttendance() {

    let today = new Date().toLocaleDateString("en-CA");

    document.getElementById("attendanceTable").innerHTML =
        students.length ? students.map(student => {

            let status = attendance[today]?.[student.id] || "Present";

            return `
                <tr>
                    <td>${safe(student.name)}</td>
                    <td>${safe(student.studentClass)}</td>
                    <td>
                        <select class="attendance-status"
                            data-id="${safe(student.id)}">
                            <option value="Present"
                                ${status === "Present" ? "selected" : ""}>
                                Present
                            </option>
                            <option value="Absent"
                                ${status === "Absent" ? "selected" : ""}>
                                Absent
                            </option>
                        </select>
                    </td>
                </tr>
            `;
        }).join("") :
        `<tr><td colspan="3">Please add students first.</td></tr>`;
}

function saveAttendance() {

    let today = new Date().toLocaleDateString("en-CA");

    attendance[today] = {};

    document.querySelectorAll(".attendance-status").forEach(select => {
        attendance[today][select.dataset.id] = select.value;
    });

    saveData("attendance", attendance);

    refreshAll();

    alert("Attendance saved successfully!");
}

// =================================
// FEES MANAGEMENT
// =================================

function renderFeeOptions() {

    let select = document.getElementById("feeStudent");
    let selected = select.value;

    select.innerHTML = `<option value="">Select Student</option>`;

    students.forEach(student => {
        select.innerHTML += `
            <option value="${safe(student.id)}">
                ${safe(student.name)}
            </option>
        `;
    });

    if (students.some(s => s.id === selected)) {
        select.value = selected;
    }
}

function addFee() {

    let studentId = document.getElementById("feeStudent").value;
    let amount = Number(document.getElementById("feeAmount").value);

    let student = students.find(s => s.id === studentId);

    if (!student || !Number.isFinite(amount) || amount <= 0) {
        alert("Please select a student and enter a valid amount!");
        return;
    }

    fees.push({
        id: "FEE" + Date.now(),
        studentName: student.name,
        studentId: student.id,
        amount: amount,
        date: new Date().toLocaleDateString("en-IN")
    });

    saveData("fees", fees);

    document.getElementById("feeAmount").value = "";

    refreshAll();

    alert("Fees submitted successfully!");
}

function renderFees() {

    document.getElementById("feeTable").innerHTML =
        fees.length ? fees.map(fee => `
            <tr>
                <td>${safe(fee.studentName)}</td>
                <td>₹${Number(fee.amount).toLocaleString("en-IN")}</td>
                <td>${safe(fee.date)}</td>
            </tr>
        `).join("") :
        `<tr><td colspan="3">No fee records available.</td></tr>`;
}

// =================================
// NOTICE BOARD
// =================================

function addNotice() {

    let title = document.getElementById("noticeTitle").value.trim();
    let message = document.getElementById("noticeMessage").value.trim();

    if (!title || !message) {
        alert("Please enter notice title and message!");
        return;
    }

    notices.unshift({
        id: "NOT" + Date.now(),
        title: title,
        message: message,
        date: new Date().toLocaleDateString("en-IN")
    });

    saveData("notices", notices);

    document.getElementById("noticeTitle").value = "";
    document.getElementById("noticeMessage").value = "";

    refreshAll();

    alert("Notice published successfully!");
}

function renderNotices() {

    document.getElementById("noticeList").innerHTML =
        notices.length ? notices.map(notice => `
            <div class="notice">
                <h4>${safe(notice.title)}</h4>
                <p>${safe(notice.message)}</p>
                <small>Published: ${safe(notice.date)}</small>
                <button class="delete"
                    onclick="deleteNotice('${safe(notice.id)}')">
                    Delete
                </button>
            </div>
        `).join("") :
        "<p>No notices published yet.</p>";
}

function deleteNotice(id) {

    if (!confirm("Delete this notice?")) return;

    notices = notices.filter(n => n.id !== id);

    saveData("notices", notices);
    refreshAll();
}

// =================================
// DASHBOARD STATISTICS
// =================================

function updateDashboard() {

    let today = new Date().toLocaleDateString("en-CA");

    let presentCount = Object.values(attendance[today] || {})
        .filter(status => status === "Present").length;

    let totalFees = fees.reduce((sum, fee) =>
        sum + Number(fee.amount), 0);

    document.getElementById("totalStudents").innerText =
        students.length;

    document.getElementById("totalTeachers").innerText =
        teachers.length;

    document.getElementById("totalAttendance").innerText =
        presentCount;

    document.getElementById("totalFees").innerText =
        "₹" + totalFees.toLocaleString("en-IN");

    document.getElementById("recentStudents").innerHTML =
        students.length ? [...students].slice(-5).reverse().map(student => `
            <tr>
                <td>${safe(student.id)}</td>
                <td>${safe(student.name)}</td>
                <td>${safe(student.studentClass)}</td>
                <td>${safe(student.phone)}</td>
            </tr>
        `).join("") :
        `<tr><td colspan="4">No students available.</td></tr>`;
}

// =================================
// REFRESH ALL MODULES
// =================================

function refreshAll() {

    renderStudents();
    renderTeachers();
    renderAttendance();
    renderFeeOptions();
    renderFees();
    renderNotices();
    updateDashboard();
}


// ===================================
// ADMIN AUTHENTICATION
// ===================================

// Check admin login
document.addEventListener("DOMContentLoaded", function() {

    if (sessionStorage.getItem("adminLoggedIn") !== "true") {

        window.location.replace("login.html");
        return;
    }

    refreshAll();

});

// Logout function
function logoutAdmin() {

    let confirmLogout = confirm(
        "Are you sure you want to logout?"
    );

    if (confirmLogout) {

        sessionStorage.removeItem("adminLoggedIn");

        window.location.replace("login.html");

    }
}