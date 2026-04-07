// Popup functionality
document.addEventListener("DOMContentLoaded", () => {
  const aboutBtn = document.getElementById("aboutBtn");
  const contactBtn = document.getElementById("contactBtn");
  const aboutPopup = document.getElementById("aboutPopup");
  const contactPopup = document.getElementById("contactPopup");
  const closes = document.querySelectorAll(".close");

  if (aboutBtn) aboutBtn.onclick = () => aboutPopup.style.display = "flex";
  if (contactBtn) contactBtn.onclick = () => contactPopup.style.display = "flex";

  closes.forEach(c => {
    c.onclick = () => {
      document.getElementById(c.dataset.close).style.display = "none";
    };
  });

  window.onclick = (event) => {
    if (event.target.classList.contains("popup")) {
      event.target.style.display = "none";
    }
  };
});
