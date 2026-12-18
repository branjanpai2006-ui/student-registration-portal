document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registrationForm");
  const errorBox = document.getElementById("formError");
  if (!form || !errorBox) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const student = Object.fromEntries(data.entries());
    const fullName = student.fullName?.trim() || "";
    const studentId = student.studentId?.trim().toUpperCase() || "";
    const email = student.email?.trim() || "";
    const phone = student.phone?.trim() || "";
    const department = student.department || "";
    const semester = student.semester || "";
    const gender = student.gender || "";
    const address = student.address?.trim() || "";

    let message = "";
    if (!fullName || !studentId || !email || !phone || !department || !semester || !gender || !address) {
      message = "Please complete all required fields.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      message = "Please enter a valid email address.";
    } else if (!/^\d{10}$/.test(phone)) {
      message = "Phone number must contain exactly 10 digits.";
    }

    if (message) {
      errorBox.textContent = message;
      return;
    }

    errorBox.textContent = "";
    const record = {
      fullName,
      studentId,
      email,
      phone,
      department,
      semester,
      gender,
      address,
      submittedAt: new Date().toLocaleString()
    };

    const records = JSON.parse(localStorage.getItem("studentApplications") || "[]");
    records.push(record);
    localStorage.setItem("studentApplications", JSON.stringify(records));
    localStorage.setItem("latestStudentApplication", JSON.stringify(record));
    window.location.href = "success.html";
  });
});
