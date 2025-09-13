const boxes = document.querySelectorAll(".unit-box");
const totalEl = document.querySelector(".total strong");

boxes.forEach(box => {
  box.addEventListener("click", () => {
   
    boxes.forEach(b => b.classList.remove("active"));

    // Open clicked one
    box.classList.add("active");

    // Update total price
    let value = box.getAttribute("data-value");
    let total = "$0.00 USD";
    if (value === "1") total = "$10.00 USD";
    if (value === "2") total = "$18.00 USD";
    if (value === "3") total = "$24.00 USD";
    totalEl.textContent = total;
  });
});
