// ----------------------
// Global Variables
// ----------------------
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
const balanceEl = document.getElementById("balance");
const descEl = document.getElementById("desc");
const amountEl = document.getElementById("amount");
const typeEl = document.getElementById("type");
const categoryEl = document.getElementById("category");
const addBtn = document.getElementById("addBtn");
const transactionList = document.getElementById("transaction-list");

let expenseChart; // Chart.js instance

// ----------------------
// Load transactions on page load
// ----------------------
transactions.forEach(renderTransaction);
updateBalance();
updateChart();

// ----------------------
// Add Transaction
// ----------------------
addBtn.addEventListener("click", () => {
  const desc = descEl.value.trim();
  const amount = parseFloat(amountEl.value);
  const type = typeEl.value;
  const category = categoryEl.value;

  if (!desc || isNaN(amount)) return alert("Please enter valid details");

  const transaction = {
    id: Date.now(), // unique id
    desc,
    amount,
    type,
    category,
    date: new Date().toLocaleString()
  };

  transactions.push(transaction);
  localStorage.setItem("transactions", JSON.stringify(transactions));

  renderTransaction(transaction);
  updateBalance();
  updateChart();

  // Clear inputs
  descEl.value = "";
  amountEl.value = "";
});

// ----------------------
// Render Transaction
// ----------------------
function renderTransaction(transaction) {
  const li = document.createElement("li");
  li.setAttribute("data-id", transaction.id);
  li.innerHTML = `
    <span>${transaction.desc} - ₹${transaction.amount.toFixed(2)} [${transaction.category}]</span>
    <span>${transaction.date}</span>
    <button class="delete-btn">Delete</button>
  `;
  li.classList.add(transaction.type);
  transactionList.appendChild(li);

  // Delete button event
  li.querySelector(".delete-btn").addEventListener("click", () => {
    deleteTransaction(transaction.id);
  });
}

// ----------------------
// Delete Transaction
// ----------------------
function deleteTransaction(id) {
  transactions = transactions.filter(t => t.id !== id);
  localStorage.setItem("transactions", JSON.stringify(transactions));
  transactionList.innerHTML = "";
  transactions.forEach(renderTransaction);
  updateBalance();
  updateChart();
}

// ----------------------
// Update Balance
// ----------------------
function updateBalance() {
  const balance = transactions.reduce((acc, t) => t.type === "income" ? acc + t.amount : acc - t.amount, 0);
  balanceEl.textContent = `₹${balance.toFixed(2)}`;
}

// ----------------------
// Update Pie Chart (Expenses)
// ----------------------
function updateChart() {
  const ctx = document.getElementById("expenseChart").getContext("2d");

  // Calculate expenses by category
  const expenseData = {};
  transactions.forEach(t => {
    if (t.type === "expense") {
      expenseData[t.category] = (expenseData[t.category] || 0) + t.amount;
    }
  });

  const labels = Object.keys(expenseData);
  const data = Object.values(expenseData);

  // Handle empty chart
  if (data.length === 0) {
    if (expenseChart) expenseChart.destroy();
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    return;
  }

  const chartData = {
    labels: labels,
    datasets: [{
      data: data,
      backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF']
    }]
  };

  if (expenseChart) expenseChart.destroy(); // Destroy previous chart
  expenseChart = new Chart(ctx, {
    type: 'pie',
    data: chartData,
    options: {
      responsive: true,
      plugins: { legend: { position: 'bottom' } }
    }
  });
}
