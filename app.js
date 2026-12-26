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

function showExpenses() {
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

resetForm();
showExpenses();