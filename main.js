// State management for the UI demo
let expenses = [];
let isDarkMode = false;

// DOM Elements
const themeToggle = document.getElementById('theme-toggle');
const expenseForm = document.querySelector('.expense-form');
const personNameInput = document.getElementById('person-name');
const amountInput = document.getElementById('amount');
const descriptionInput = document.getElementById('description');
const listContainer = document.getElementById('list-container');
const totalAmountDisplay = document.getElementById('total-amount');
const perPersonDisplay = document.getElementById('per-person');
const settlementContainer = document.getElementById('settlement-container');

// Theme Logic
const initTheme = () => {
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.body.className = `${savedTheme}-theme`;
  document.documentElement.setAttribute('data-theme', savedTheme);
  isDarkMode = savedTheme === 'dark';
};

themeToggle.addEventListener('click', () => {
  isDarkMode = !isDarkMode;
  const theme = isDarkMode ? 'dark' : 'light';
  document.body.className = `${theme}-theme`;
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
});

// Expense Logic
const addExpense = (e) => {
  e.preventDefault();

  const name = personNameInput.value.trim();
  const amount = parseFloat(amountInput.value);
  const description = descriptionInput.value.trim() || 'No description';

  if (!name || isNaN(amount)) return;

  const newExpense = {
    id: Date.now(),
    name,
    amount,
    description,
    date: new Date().toLocaleDateString()
  };

  expenses.push(newExpense);
  resetForm();
  updateUI();
};

const resetForm = () => {
  personNameInput.value = '';
  amountInput.value = '';
  descriptionInput.value = '';
  personNameInput.focus();
};

const updateUI = () => {
  renderExpenses();
  calculateSummary();
  generateSettlements();
};

const renderExpenses = () => {
  if (expenses.length === 0) {
    listContainer.innerHTML = `<p>No expenses added yet. Start by adding one above!</p>`;
    listContainer.classList.add('empty-state');
    return;
  }

  listContainer.classList.remove('empty-state');
  listContainer.innerHTML = expenses.map(exp => `
    <div class="expense-item">
      <div class="expense-info">
        <h4>${exp.name}</h4>
        <p>${exp.description} • ${exp.date}</p>
      </div>
      <div class="expense-amount">₹${exp.amount.toFixed(2)}</div>
    </div>
  `).join('');
};

const calculateSummary = () => {
  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const people = new Set(expenses.map(e => e.name)).size || 1;
  const perPerson = total / people;

  totalAmountDisplay.textContent = `₹${total.toFixed(2)}`;
  perPersonDisplay.textContent = `₹${perPerson.toFixed(2)}`;
};

/**
 * Super simplified settlement logic for UI demonstration
 * In a real app, this would use a proper splitting algorithm.
 */
const generateSettlements = () => {
  if (expenses.length < 2) {
    settlementContainer.innerHTML = `
      <div class="info-card">
        <p>Add expenses from different people to see how to settle up.</p>
      </div>
    `;
    return;
  }

  const balances = {};
  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const people = Array.from(new Set(expenses.map(e => e.name)));
  const perPerson = total / people.length;

  people.forEach(p => balances[p] = -perPerson);
  expenses.forEach(exp => {
    balances[exp.name] += exp.amount;
  });

  const creditors = [];
  const debtors = [];

  for (const person in balances) {
    if (balances[person] > 0.1) creditors.push({ name: person, amount: balances[person] });
    else if (balances[person] < -0.1) debtors.push({ name: person, amount: Math.abs(balances[person]) });
  }

  let settlementHTML = '';
  
  // Dummy simplified settlements for visual impact
  debtors.forEach(debtor => {
    creditors.forEach(creditor => {
      const amount = Math.min(debtor.amount, creditor.amount);
      if (amount > 0.1) {
        settlementHTML += `
          <div class="settlement-card">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17l9.2-9.2M17 17V7H7"/></svg>
            <span><strong>${debtor.name}</strong> pays <strong>₹${amount.toFixed(2)}</strong> to <strong>${creditor.name}</strong></span>
          </div>
        `;
        debtor.amount -= amount;
        creditor.amount -= amount;
      }
    });
  });

  settlementContainer.innerHTML = settlementHTML || `<div class="info-card"><p>Everyone is settled up!</p></div>`;
};

// Initialize
initTheme();
expenseForm.addEventListener('submit', addExpense);

// Add some demo data for initial "wow" factor if empty
window.addEventListener('load', () => {
  if (expenses.length === 0) {
    // Optional: add dummy data here if needed for initial display
  }
});
