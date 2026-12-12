(function () {
  "use strict";

  const form = document.getElementById("register-form");
  const fullname = document.getElementById("fullname");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  const confirmPassword = document.getElementById("confirm-password");
  const successBox = document.getElementById("form-success");

  const fullnameMsg = document.getElementById("fullname-msg");
  const emailMsg = document.getElementById("email-msg");
  const passwordMsg = document.getElementById("password-msg");
  const confirmPasswordMsg = document.getElementById("confirm-password-msg");

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setStatus(inputEl, msgEl, isValid, message) {
    inputEl.classList.toggle("is-valid", isValid);
    inputEl.classList.toggle("is-invalid", !isValid);
    msgEl.className = "field-msg " + (isValid ? "valid" : "error");
    msgEl.textContent = (isValid ? "✓ " : "✗ ") + message;
    return isValid;
  }

  function validateFullname() {
    const val = fullname.value.trim();
    if (!val) {
      return setStatus(fullname, fullnameMsg, false, "Vui lòng nhập họ và tên.");
    }
    return setStatus(fullname, fullnameMsg, true, "Hợp lệ");
  }

  function validateEmail() {
    const val = email.value.trim();
    if (!val) {
      return setStatus(email, emailMsg, false, "Vui lòng nhập địa chỉ email.");
    }
    if (!EMAIL_REGEX.test(val)) {
      return setStatus(email, emailMsg, false, "Email không đúng định dạng.");
    }
    return setStatus(email, emailMsg, true, "Hợp lệ");
  }

  function validatePassword() {
    const val = password.value;
    if (val.length < 6) {
      return setStatus(password, passwordMsg, false, "Mật khẩu phải có ít nhất 6 ký tự.");
    }
    return setStatus(password, passwordMsg, true, "Hợp lệ");
  }

  function validateConfirmPassword() {
    const val = confirmPassword.value;
    if (!val) {
      return setStatus(confirmPassword, confirmPasswordMsg, false, "Vui lòng xác nhận mật khẩu.");
    }
    if (val !== password.value) {
      return setStatus(confirmPassword, confirmPasswordMsg, false, "Mật khẩu xác nhận không khớp.");
    }
    return setStatus(confirmPassword, confirmPasswordMsg, true, "Hợp lệ");
  }

  fullname.addEventListener("input", validateFullname);
  email.addEventListener("input", validateEmail);
  password.addEventListener("input", function () {
    validatePassword();
    if (confirmPassword.value) validateConfirmPassword();
  });
  confirmPassword.addEventListener("input", validateConfirmPassword);

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const ok1 = validateFullname();
    const ok2 = validateEmail();
    const ok3 = validatePassword();
    const ok4 = validateConfirmPassword();

    if (ok1 && ok2 && ok3 && ok4) {
      successBox.hidden = false;
    } else {
      successBox.hidden = true;
    }
  });
})();
