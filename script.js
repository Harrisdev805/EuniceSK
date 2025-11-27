// Photo Modal
const modal = document.getElementById("modal");
const openModal = document.getElementById("openModal");
const closeModal = document.getElementById("closeModal");

openModal.onclick = () => modal.style.display = "flex";
closeModal.onclick = () => modal.style.display = "none";

window.onclick = e => {
  if (e.target === modal) modal.style.display = "none";
};

// Contact Form Confirm Modal
const contactForm = document.getElementById("contactForm");
const confirmModal = document.getElementById("confirmModal");

contactForm.onsubmit = e => {
  e.preventDefault();
  confirmModal.style.display = "flex";
};

document.getElementById("yesBtn").onclick = () => {
  confirmModal.style.display = "none";
  alert("Form Submitted!");
};

document.getElementById("noBtn").onclick = () =>
  confirmModal.style.display = "none";
