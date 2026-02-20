// Wait for the page to load
document.addEventListener("DOMContentLoaded", () => {
  const checkBtn = document.getElementById("checkBtn");
  const resultBox = document.getElementById("result");

  checkBtn.addEventListener("click", () => {
    // Get user inputs using prompt()
    const budget = Number(prompt("What is your current budget? (in ETB)"));
    const price = Number(prompt("How much does the item cost? (in ETB)"));
    const savings = Number(prompt("How much do you have in extra savings? (in ETB)\n(Enter 0 if none)") || 0);

    // Basic input validation
    if (isNaN(budget) || isNaN(price) || isNaN(savings)) {
      resultBox.textContent = "Please enter valid numbers only.";
      resultBox.className = "result-box result-no";
      resultBox.style.opacity = "1";
      return;
    }

    // Calculate total money available
    const totalMoney = budget + savings;
    
    // Decision logic
    let message = "";
    let resultClass = "";

    if (totalMoney >= price) {
      const leftover = totalMoney - price;
      message = `Yes! You can buy it 🎉\n\nAfter buying, you'll have ${leftover.toFixed(2)} ETB left.`;
      resultClass = "result-yes";
    } else {
      const shortage = price - totalMoney;
      message = `No, not yet 😔\n\nYou're short by ${shortage.toFixed(2)} ETB.\nKeep saving!`;
      resultClass = "result-no";
    }

    // Show result with animation
    resultBox.textContent = message;
    resultBox.className = "result-box " + resultClass;
    resultBox.style.opacity = "1";
  });
});