document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;

    let message = document.getElementById("message");

    if (email === "" || password === "") {
      message.style.color = "red";
      message.innerHTML = "Vui lòng nhập đầy đủ thông tin!";
      return;
    }

    alert("Đăng nhập thành công!");


    window.location.href = "../Trang chủ/trangchu.html";
  });
});
