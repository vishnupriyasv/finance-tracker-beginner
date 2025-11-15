let balance = 0;
let transactions = [];

// DOM Elements
const balanceEl = document.getElementById("balance");
const descEl = document.getElementById("desc");
const amountEl = document.getElementById("amount");
const typeEl = document.getElementById("type");
const addBtn = document.getElementById("addBtn");
const transactionList = document.getElementById("transaction-list");

// Load transactions from localStorage
if(localStorage.getItem("transactions")) {
  transactions = JSON.parse(localStorage.getItem("transactions"));
  transactions.forEach(renderTransaction);
  updateBalance();
}

// Add transaction
addBtn.addEventListener("click", () => {
  const desc = descEl.value.trim();
  const amount = parseFloat(amountEl.value);
  const type = typeEl.value;

  if(desc === "" || isNaN(amount)) return alert("Please enter valid details");

  const transaction = { desc, amount, type };
  transactions.push(transaction);
  localStorage.setItem("transactions", JSON.stringify(transactions));

  renderTransaction(transaction);
  updateBalance();

  // Clear inputs
  descEl.value = "";
  amountEl.value = "";
});

// Render transaction in list
function renderTransaction(transaction) {
  const li = document.createElement("li");
  li.textContent = `${transaction.desc}: $${transaction.amount.toFixed(2)}`;
  li.classList.add(transaction.type);
  transactionList.appendChild(li);
}

// Update balance
function updateBalance() {
  balance = transactions.reduce((acc, t) => t.type === "income" ? acc + t.amount : acc - t.amount, 0);
  balanceEl.textContent = balance.toFixed(2);
}
