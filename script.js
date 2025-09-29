// อ้างอิง Element
const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");
const showRegister = document.getElementById("show-register");
const showLogin = document.getElementById("show-login");
const message = document.getElementById("message");
const formTitle = document.getElementById("form-title");

// สลับฟอร์ม
showRegister.addEventListener("click", () => {
  loginForm.style.display = "none";
  registerForm.style.display = "block";
  formTitle.textContent = "สมัครสมาชิก";
  message.textContent = "";
});

showLogin.addEventListener("click", () => {
  loginForm.style.display = "block";
  registerForm.style.display = "none";
  formTitle.textContent = "เข้าสู่ระบบ";
  message.textContent = "";
});

// ฟังก์ชันดึงข้อมูลผู้ใช้จาก localStorage
function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

// ฟังก์ชันบันทึกผู้ใช้
function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

// สมัครสมาชิก
registerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const username = document.getElementById("register-username").value.trim();
  const password = document.getElementById("register-password").value;

  let users = getUsers();

  // ตรวจสอบว่ามีชื่อซ้ำไหม
  if (users.find(user => user.username === username)) {
    message.textContent = "⚠️ มีชื่อผู้ใช้นี้แล้ว!";
    return;
  }

  // เพิ่มผู้ใช้ใหม่
  users.push({ username, password });
  saveUsers(users);

  message.textContent = "✅ สมัครสมาชิกสำเร็จ! กรุณาเข้าสู่ระบบ";
  registerForm.reset();
});

// เข้าสู่ระบบ
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const username = document.getElementById("login-username").value.trim();
  const password = document.getElementById("login-password").value;

  let users = getUsers();
  let user = users.find(user => user.username === username && user.password === password);

  if (user) {
    // ✅ ถ้า login สำเร็จ -> redirect
    window.location.href = "https://sites.google.com/view/thanapolkongsanthia/%E0%B8%AB%E0%B8%99%E0%B8%B2%E0%B9%81%E0%B8%A3%E0%B8%81";
  } else {
    message.textContent = "❌ ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง";
  }
});
