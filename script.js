
const orderForm = document.getElementById("orderForm");
const submitBtn = document.getElementById("submitBtn");

if (orderForm && submitBtn) {

  const statusMessage = document.createElement("p");
  statusMessage.style.cssText =
    "text-align:center;margin-top:12px;font-size:13px;font-weight:700;";
  statusMessage.setAttribute("aria-live", "polite");

  submitBtn.insertAdjacentElement("afterend", statusMessage);

  orderForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    submitBtn.disabled = true;
    submitBtn.textContent = "SENDING ORDER...";
    statusMessage.textContent = "";
    statusMessage.style.color = "#07549a";

    try {

      const response = await fetch(
        "https://formsubmit.co/ajax/sargunatethymeet@gmail.com",
        {
          method: "POST",
          headers: {
            "Accept": "application/json"
          },
          body: new FormData(orderForm)
        }
      );

      const result = await response.json();

      if (String(result.success) !== "true") {
        throw new Error(
          result.message || "Order could not be submitted."
        );
      }

      statusMessage.textContent =
        "✓ Your order has been submitted successfully!";
      statusMessage.style.color = "green";

      orderForm.reset();

    } catch (error) {

      statusMessage.textContent =
        "❌ " + (error.message || "Network error. Please try again.");

      statusMessage.style.color = "red";

    } finally {

      submitBtn.disabled = false;
      submitBtn.innerHTML = 'PLACE YOUR ORDER <span>↗</span>';

    }

  });

}
