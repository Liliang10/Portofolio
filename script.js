document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".project-card").forEach(card => {
    card.addEventListener("click", () => {
      window.open(card.getAttribute("data-link"), "_blank");
    });
  });

  const form = document.getElementById("contactForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Terima kasih! Pesan Anda telah dikirim (simulasi).");
    form.reset();
  });
});