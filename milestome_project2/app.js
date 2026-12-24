const STORAGE_KEY = 'my-money-tracker-transactions';
const form = document.querySelector('#transaction-form');
const dateInput = document.querySelector('#date');
const list = document.querySelector('#transaction-list');
const filter = document.querySelector('#category-filter');
const emptyMessage = document.querySelector('#empty-message');

function getToday() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

function loadTransactions() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

let transactions = loadTransactions();
dateInput.value = getToday();

function formatMoney(amount) {
  return `Rs. ${Number(amount).toFixed(2)}`;
}

function render() {
  const income = transactions.filter((item) => item.type === 'income').reduce((sum, item) => sum + Number(item.amount), 0);
  const expenses = transactions.filter((item) => item.type === 'expense').reduce((sum, item) => sum + Number(item.amount), 0);
  document.querySelector('#income-total').textContent = formatMoney(income);
  document.querySelector('#expense-total').textContent = formatMoney(expenses);
  document.querySelector('#balance-total').textContent = formatMoney(income - expenses);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));

  const visible = [...transactions]
    .filter((item) => filter.value === 'all' || item.category === filter.value)
    .sort((a, b) => b.date.localeCompare(a.date));
  list.replaceChildren();
  emptyMessage.hidden = visible.length > 0;
  if (!visible.length) {
    emptyMessage.textContent = transactions.length
      ? 'There are no transactions in this category.'
      : 'No transactions yet. Add one using the form.';
  }

  visible.forEach((item) => {
    const row = document.createElement('li');
    row.className = 'transaction-item';
    const details = document.createElement('div');
    const description = document.createElement('p');
    description.className = 'transaction-description';
    description.textContent = item.description;
    const meta = document.createElement('p');
    meta.className = 'transaction-details';
    meta.textContent = `${item.category} - ${item.date}`;
    details.append(description, meta);

    const amount = document.createElement('span');
    amount.className = `transaction-amount ${item.type}`;
    amount.textContent = `${item.type === 'income' ? '+' : '-'}${formatMoney(item.amount)}`;
    const remove = document.createElement('button');
    remove.className = 'delete-button';
    remove.type = 'button';
    remove.textContent = 'Delete';
    remove.setAttribute('aria-label', `Delete ${item.description}`);
    remove.addEventListener('click', () => {
      transactions = transactions.filter((transaction) => transaction.id !== item.id);
      render();
    });
    row.append(details, amount, remove);
    list.append(row);
  });
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const amount = Number(data.get('amount'));
  if (!Number.isFinite(amount) || amount <= 0) return;
  transactions.push({
    id: `${Date.now()}-${Math.random()}`,
    description: String(data.get('description')).trim(),
    amount,
    type: data.get('type'),
    category: data.get('category'),
    date: data.get('date')
  });
  form.reset();
  dateInput.value = getToday();
  render();
});

filter.addEventListener('change', render);
render();
