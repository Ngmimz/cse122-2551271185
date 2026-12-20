(function () {
  "use strict";

  const form = document.getElementById("club-form");
  const alertBox = document.getElementById("register-alert");

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.checkValidity()) {
      event.stopPropagation();
      alertBox.classList.add("d-none");
    } else {
      alertBox.classList.remove("d-none");
    }
    form.classList.add("was-validated");
  });

  form.addEventListener("reset", function () {
    form.classList.remove("was-validated");
    alertBox.classList.add("d-none");
  });
})();
