
const orderForm = document.getElementById("orderForm");

if (orderForm) {
  orderForm.addEventListener("submit", function () {
    const submitBtn = document.getElementById("submitBtn");
    submitBtn.innerHTML = "SENDING ORDER...";
  });
}
