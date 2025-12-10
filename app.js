document.addEventListener("DOMContentLoaded", () => {
  const triggers = document.querySelectorAll(".creepy-trigger");

  triggers.forEach((t) => {
    t.addEventListener("mouseenter", () => {
      window.location.href = "/creepy";
    });
  });
});