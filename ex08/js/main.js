/* Đánh dấu mục menu đang được chọn và cuộn mượt tới chuyên mục */
document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".sidebar a[href^='#']");
  const topLinks = document.querySelectorAll(".back-to-top");

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      const target = document.querySelector(targetId);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });

      navLinks.forEach((item) => item.classList.remove("active"));
      link.classList.add("active");
    });
  });

  topLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
      navLinks.forEach((item) => item.classList.remove("active"));
    });
  });
});
