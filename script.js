const form = document.getElementById("appointmentForm");
const appointmentList = document.getElementById("appointmentList");
const clearAllBtn = document.getElementById("clearAllBtn");

let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

function saveAppointments() {
  localStorage.setItem("appointments", JSON.stringify(appointments));
}

function renderAppointments() {
  appointmentList.innerHTML = "";

  if (appointments.length === 0) {
    appointmentList.innerHTML = '<p class="empty">Chưa có lịch hẹn nào.</p>';
    return;
  }

  appointments.forEach((appointment, index) => {
    const item = document.createElement("div");
    item.className = "appointment-item";

    item.innerHTML = `
      <h3>${appointment.fullName}</h3>
      <p><strong>SĐT:</strong> ${appointment.phone}</p>
      <p><strong>Chuyên khoa:</strong> ${appointment.department}</p>
      <p><strong>Ngày giờ:</strong> ${appointment.date} - ${appointment.time}</p>
      <p><strong>Ghi chú:</strong> ${appointment.note || "Không có"}</p>
      <button class="delete-btn" onclick="deleteAppointment(${index})">Xóa lịch này</button>
    `;

    appointmentList.appendChild(item);
  });
}

function deleteAppointment(index) {
  const isConfirmed = confirm("Bạn có chắc muốn xóa lịch hẹn này không?");
  if (!isConfirmed) return;

  appointments.splice(index, 1);
  saveAppointments();
  renderAppointments();
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const appointment = {
    fullName: document.getElementById("fullName").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    department: document.getElementById("department").value,
    date: document.getElementById("date").value,
    time: document.getElementById("time").value,
    note: document.getElementById("note").value.trim()
  };

  if (!appointment.fullName || !appointment.phone || !appointment.department || !appointment.date || !appointment.time) {
    alert("Vui lòng nhập đầy đủ thông tin bắt buộc.");
    return;
  }

  appointments.push(appointment);
  saveAppointments();
  renderAppointments();

  form.reset();
  alert("Đặt lịch thành công!");
});

clearAllBtn.addEventListener("click", function () {
  if (appointments.length === 0) {
    alert("Không có lịch hẹn nào để xóa.");
    return;
  }

  const isConfirmed = confirm("Bạn có chắc muốn xóa toàn bộ lịch hẹn không?");
  if (!isConfirmed) return;

  appointments = [];
  saveAppointments();
  renderAppointments();
});

renderAppointments();
