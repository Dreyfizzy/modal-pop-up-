// ===== Modal Popup Logic =====

// Get modal element
const modal = document.getElementById("myModal");

// Get button that opens the modal
const btn = document.getElementById("openModalBtn");

// Get <span> element that closes the modal
const closeBtn = document.querySelector(".close");

// Open modal when button is clicked
btn.onclick = function () {
  modal.style.display = "flex"; // Use flex to center content
};

// Close modal when X is clicked
closeBtn.onclick = function () {
  modal.style.display = "none";
};

// Close modal when clicking outside content
window.onclick = function (event) {
  if (event.target === modal) {
    modal.style.display = "none";
  }
};