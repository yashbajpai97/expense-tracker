const form = document.querySelector('#expense-form');
const list = document.querySelector('#list');
const amountInput = document.querySelector('#amount');
const categoryInput = document.querySelector('#category');
const dateInput = document.querySelector('#date');
const noteInput = document.querySelector('#note');
const saveButton = form.querySelector('button');

let expenses = JSON.parse(localStorage.getItem('expenses')) || [];
let editingId = null; // null means we're adding, not editing

function save() {
  localStorage.setItem('expenses', JSON.stringify(expenses));
}

function resetForm() {
  form.reset();
  dateInput.value = new Date().toLocaleDateString('en-CA');
  editingId = null;
  saveButton.textContent = 'Save expense';
}

function makeButton(label, action) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  button.addEventListener('click', action);
  return button;
}

function startEdit(expense) {
  editingId = expense.id;
  amountInput.value = expense.amount;
  categoryInput.value = expense.category;
  dateInput.value = expense.date;
  noteInput.value = expense.note;
  saveButton.textContent = 'Update expense';
  amountInput.focus();
}

function deleteExpense(id) {
  if (!confirm('Delete this expense?')) return;
  expenses = expenses.filter((e) => e.id !== id);
  save();
  if (editingId === id) resetForm();
  showExpenses();
}
function showChart() {
  const chart = document.querySelector('#chart');
  const month = new Date().toLocaleDateString('en-CA').slice(0, 7);

  const totals = categories.map((category) => ({
    category,
    spent: expenses
      .filter((e) => e.category === category && e.date.startsWith(month))
      .reduce((total, e) => total + e.amount, 0)
  }));
  const highest = Math.max(...totals.map((t) => t.spent), 1);

  chart.textContent = '';
  for (const { category, spent } of totals) {
    const label = document.createElement('div');
    label.textContent = `${category}: ₹${Math.round(spent * 100) / 100}`;

    const bar = document.createElement('div');
    bar.className = 'bar';
    bar.style.width = `${(spent / highest) * 100}%`;

    chart.append(label, bar);
  }
}
function showExpenses() {
    showBudgets();
    showChart();
  list.textContent = '';
  for (const e of expenses) {
    const item = document.createElement('li');
    item.textContent = `${e.date} | ${e.category} | ₹${e.amount} | ${e.note}`;
    item.append(
      makeButton('Edit', () => startEdit(e)),
      makeButton('Delete', () => deleteExpense(e.id))
    );
    list.append(item);
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const expense = {
    id: editingId ?? Date.now(),
    amount: Number(amountInput.value),
    category: categoryInput.value,
    date: dateInput.value,
    note: noteInput.value.trim()
  };

  if (editingId === null) {
    expenses.push(expense);
  } else {
    expenses = expenses.map((e) => (e.id === editingId ? expense : e));
  }

  save();
  resetForm();
  showExpenses();
});
const budgetForm = document.querySelector('#budget-form');
const summary = document.querySelector('#summary');
const categories = ['Food', 'Travel', 'Bills', 'Shopping'];
const budgets = JSON.parse(localStorage.getItem('budgets')) || {};

function showBudgets() {
  const month = new Date().toLocaleDateString('en-CA').slice(0, 7); // YYYY-MM
  summary.textContent = '';

  for (const category of categories) {
    const spent = expenses
      .filter((e) => e.category === category && e.date.startsWith(month))
      .reduce((total, e) => total + e.amount, 0);
    const limit = budgets[category] || 0;
    const left = Math.round((limit - spent) * 100) / 100;

    const item = document.createElement('li');
    if (limit === 0) {
      item.textContent = `${category}: ₹${spent} spent, no limit set`;
    } else if (left >= 0) {
      item.textContent = `${category}: ₹${left} left of ₹${limit}`;
    } else {
      item.textContent = `${category}: ₹${-left} over your ₹${limit} limit`;
    }
    summary.append(item);
  }
}

for (const category of categories) {
  budgetForm.elements[category].value = budgets[category] ?? '';
}

budgetForm.addEventListener('submit', (event) => {
  event.preventDefault();
  for (const category of categories) {
    budgets[category] = Number(budgetForm.elements[category].value);
  }
  localStorage.setItem('budgets', JSON.stringify(budgets));
  showBudgets();
});
resetForm();
showExpenses();