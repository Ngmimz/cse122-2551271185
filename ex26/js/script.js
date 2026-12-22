(function () {
  "use strict";

  const form = document.getElementById("frmClb");
  const ketQua = document.getElementById("ketQua");

  if (!form || !ketQua) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    form.classList.add("is-validated");

    if (!form.checkValidity()) {
      event.stopPropagation();
      ketQua.classList.add("d-none");
      ketQua.textContent = "";
      return;
    }

    const data = new FormData(form);
    const hoTen = String(data.get("hoTen") || "").trim();
    const maSv = String(data.get("maSv") || "").trim();
    const lop = String(data.get("lop") || "").trim();
    const kyNang = String(data.get("kn") || "").trim();

    ketQua.textContent =
      "Đăng ký thành công: " +
      hoTen +
      " (" +
      maSv +
      " - " +
      lop +
      ") | Kỹ năng: " +
      kyNang;
    ketQua.classList.remove("d-none");
  });

  form.addEventListener("reset", function () {
    form.classList.remove("is-validated");
    ketQua.classList.add("d-none");
    ketQua.textContent = "";
  });
})();
