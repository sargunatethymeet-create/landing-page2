
const orderForm = document.getElementById("orderForm");
const submitBtn = document.getElementById("submitBtn");

orderForm.addEventListener("submit", function () {
  submitBtn.disabled = true;
  submitBtn.innerHTML = "SUBMITTING ORDER...";
});
