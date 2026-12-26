const form = document.querySelector('#expense-form');
const list = document.querySelector('#list');
const dateInput = document.querySelector('#date');

// Load saved expenses, or start with an empty list
const expenses = JSON.parse(localStorage.getItem('expenses')) || [];

function setToday() {
  dateInput.value = new Date().toLocaleDateString('en-CA'); // YYYY-MM-DD
}

function showExpenses() {
  list.textContent = '';
  for (const e of expenses) {
    const item = document.createElement('li');
    item.textContent = `${e.date} | ${e.category} | ₹${e.amount} | ${e.note}`;
    list.append(item);
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault(); // stop the page from reloading

  expenses.push({
    id: Date.now(),
    amount: Number(document.querySelector('#amount').value),
    category: document.querySelector('#category').value,
    date: dateInput.value,
    note: document.querySelector('#note').value.trim()
  });

  localStorage.setItem('expenses', JSON.stringify(expenses));
  showExpenses();
  form.reset();
  setToday();
});

setToday();
showExpenses();