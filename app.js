const STORAGE_KEY = "fintrack_transactions_v1";
const THEME_KEY = "fintrack_theme_v1";
const CURRENCY_KEY = "fintrack_usd_rate_v1";

const readTransactions = () => {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
};

const saveTransactions = (items) =>
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));

const money = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR"
  }).format(Number(value) || 0);

const safeText = (value) =>
  String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));

const formatDate = (value) =>
  value
    ? new Date(`${value}T00:00:00`).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
      })
    : "—";

// THEME

function setupTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY);

  if (savedTheme === "dark") {
    document.body.classList.add("dark");
  }

  const button = document.getElementById("themeToggle");

  if (button) {
    button.addEventListener("click", () => {
      document.body.classList.toggle("dark");

      localStorage.setItem(
        THEME_KEY,
        document.body.classList.contains("dark") ? "dark" : "light"
      );
    });
  }
}

// TOTALS

function totals(items) {
  const income = items
    .filter(x => x.type === "income")
    .reduce((sum, x) => sum + Number(x.amount), 0);

  const expense = items
    .filter(x => x.type === "expense")
    .reduce((sum, x) => sum + Number(x.amount), 0);

  return {
    income,
    expense,
    balance: income - expense
  };
}

// DASHBOARD SUMMARY

function renderSummary() {
  const items = readTransactions();
  const sums = totals(items);

  const balanceEl = document.getElementById("totalBalance");
  const incomeEl = document.getElementById("totalIncome");
  const expenseEl = document.getElementById("totalExpense");

  if (balanceEl) balanceEl.textContent = money(sums.balance);
  if (incomeEl) incomeEl.textContent = money(sums.income);
  if (expenseEl) expenseEl.textContent = money(sums.expense);
}

// RECENT TRANSACTIONS

function renderRecent() {
  const container = document.getElementById("recentTransactions");

  if (!container) return;

  const items = readTransactions()
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  if (!items.length) {
    container.innerHTML =
      '<div class="empty-state">No transactions yet.<br>Choose “Add transaction” to record your first entry.</div>';
    return;
  }

  container.innerHTML = items.map(item => `
    <div class="transaction-row">
      <div class="transaction-icon">
        ${item.type === "income" ? "↗" : "↘"}
      </div>

      <div class="transaction-info">
        <strong>${safeText(item.description)}</strong>
        <small>${safeText(item.category)} · ${formatDate(item.date)}</small>
      </div>

      <span class="amount ${item.type}">
        ${item.type === "income" ? "+" : "−"}${money(item.amount)}
      </span>
    </div>
  `).join("");
}

// CATEGORY TOTALS

function categoryTotals(items) {
  const map = {};

  items
    .filter(x => x.type === "expense")
    .forEach(x => {
      map[x.category] = (map[x.category] || 0) + Number(x.amount);
    });

  return Object.entries(map).sort((a, b) => b[1] - a[1]);
}

// DASHBOARD HORIZONTAL BAR CHART

function chartMarkup(entries) {
  if (!entries.length) {
    return '<div class="empty-state">No expense data to display yet.</div>';
  }

  const max = Math.max(...entries.map(x => x[1]), 1);

  return entries.map(([name, value]) => `
    <div class="chart-row">
      <span>${safeText(name)}</span>

      <div class="chart-track">
        <div class="chart-fill" style="width:${(value / max) * 100}%"></div>
      </div>

      <span class="chart-value">${money(value)}</span>
    </div>
  `).join("");
}

function renderDashboardChart() {
  const el = document.getElementById("dashboardCategoryChart");

  if (el) {
    el.innerHTML = chartMarkup(
      categoryTotals(readTransactions()).slice(0, 5)
    );
  }
}

// ADD AND EDIT TRANSACTIONS

function setupTransactionForm() {
  const form = document.getElementById("transactionForm");

  if (!form) return;

  const dateInput = document.getElementById("date");
  const idInput = document.getElementById("transactionId");
  const message = document.getElementById("formMessage");

  const params = new URLSearchParams(location.search);
  const editId = params.get("edit");

  if (!dateInput.value) {
    dateInput.value = new Date().toISOString().slice(0, 10);
  }

  if (editId) {
    const existing = readTransactions().find(x => x.id === editId);

    if (existing) {
      idInput.value = existing.id;
      document.getElementById("description").value = existing.description;
      document.getElementById("amount").value = existing.amount;
      document.getElementById("type").value = existing.type;
      document.getElementById("category").value = existing.category;
      dateInput.value = existing.date;

      document.getElementById("saveTransaction").textContent =
        "Update transaction";

      document.querySelector(".topbar h1").textContent =
        "Edit transaction";
    }
  }

  form.addEventListener("submit", event => {
    event.preventDefault();

    const description = document.getElementById("description").value.trim();
    const amount = Number(document.getElementById("amount").value);
    const type = document.getElementById("type").value;
    const category = document.getElementById("category").value;
    const date = dateInput.value;

    if (
      !description ||
      !Number.isFinite(amount) ||
      amount <= 0 ||
      !category ||
      !date
    ) {
      message.textContent =
        "Please enter a valid description, amount, category and date.";

      message.style.color = "var(--red)";
      return;
    }

    const items = readTransactions();

    const id = idInput.value ||
      (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()));

    const transaction = {
      id,
      description,
      amount,
      type,
      category,
      date
    };

    const index = items.findIndex(x => x.id === id);

    if (index >= 0) {
      items[index] = transaction;
    } else {
      items.push(transaction);
    }

    saveTransactions(items);

    message.textContent =
      index >= 0
        ? "Transaction updated successfully!"
        : "Transaction saved successfully!";

    message.style.color = "var(--green)";

    form.reset();
    idInput.value = "";
    dateInput.value = new Date().toISOString().slice(0, 10);

    document.getElementById("saveTransaction").textContent =
      "Save transaction";

    if (index >= 0) {
      setTimeout(() => {
        location.href = "transactions.html";
      }, 650);
    }
  });

  document.getElementById("clearForm").addEventListener("click", () => {
    setTimeout(() => {
      idInput.value = "";
      dateInput.value = new Date().toISOString().slice(0, 10);

      document.getElementById("saveTransaction").textContent =
        "Save transaction";

      message.textContent = "";
    }, 0);
  });
}

// TRANSACTION HISTORY

function renderTransactionTable() {
  const body = document.getElementById("transactionTableBody");

  if (!body) return;

  const search = (
    document.getElementById("searchTransactions").value || ""
  ).toLowerCase();

  const type = document.getElementById("filterType").value;
  const category = document.getElementById("filterCategory").value;

  const all = readTransactions()
    .sort((a, b) => b.date.localeCompare(a.date));

  const filtered = all.filter(x =>
    (
      x.description.toLowerCase().includes(search) ||
      x.category.toLowerCase().includes(search)
    ) &&
    (type === "all" || x.type === type) &&
    (category === "all" || x.category === category)
  );

  if (!filtered.length) {
    body.innerHTML =
      '<tr><td colspan="6"><div class="empty-state">No matching transactions found.</div></td></tr>';
  } else {
    body.innerHTML = filtered.map(x => `
      <tr>
        <td><strong>${safeText(x.description)}</strong></td>
        <td>${safeText(x.category)}</td>
        <td>${formatDate(x.date)}</td>

        <td>
          <span class="type-pill ${x.type}">${x.type}</span>
        </td>

        <td class="align-right">
          <span class="amount ${x.type}">
            ${x.type === "income" ? "+" : "−"}${money(x.amount)}
          </span>
        </td>

        <td>
          <div class="action-buttons">
            <button
              class="icon-button"
              data-edit="${safeText(x.id)}"
              type="button"
              aria-label="Edit">
              Edit
            </button>

            <button
              class="icon-button"
              data-delete="${safeText(x.id)}"
              type="button"
              aria-label="Delete">
              Delete
            </button>
          </div>
        </td>
      </tr>
    `).join("");
  }

  document.getElementById("transactionCount").textContent =
    `Showing ${filtered.length} of ${all.length} transactions`;
}

function setupTransactionHistory() {
  const body = document.getElementById("transactionTableBody");

  if (!body) return;

  ["searchTransactions", "filterType", "filterCategory"].forEach(id => {
    const element = document.getElementById(id);

    element.addEventListener(
      id === "searchTransactions" ? "input" : "change",
      renderTransactionTable
    );
  });

  body.addEventListener("click", event => {
    const editButton = event.target.closest("[data-edit]");
    const deleteButton = event.target.closest("[data-delete]");

    if (editButton) {
      location.href =
        `add-transaction.html?edit=${encodeURIComponent(editButton.dataset.edit)}`;
    }

    if (deleteButton) {
      const id = deleteButton.dataset.delete;

      if (confirm("Are you sure you want to delete this transaction?")) {
        saveTransactions(
          readTransactions().filter(x => x.id !== id)
        );

        renderTransactionTable();
      }
    }
  });

  document.getElementById("exportCsv").addEventListener("click", exportCsv);

  renderTransactionTable();
}

// CSV EXPORT

function exportCsv() {
  const items = readTransactions();

  if (!items.length) {
    alert("There are no transactions to export.");
    return;
  }

  const headers = [
    "Description",
    "Amount (INR)",
    "Type",
    "Category",
    "Date"
  ];

  const rows = items.map(x => [
    x.description,
    x.amount,
    x.type,
    x.category,
    x.date
  ]);

  const csv = [headers, ...rows]
    .map(row =>
      row.map(value =>
        `"${String(value).replace(/"/g, '""')}"`
      ).join(",")
    )
    .join("\n");

  const blob = new Blob(
    ["\uFEFF" + csv],
    { type: "text/csv;charset=utf-8;" }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "fintrack-transactions.csv";
  link.click();

  URL.revokeObjectURL(url);
}

// NEW CATEGORY ANALYSIS PIE CHART

function pieChartMarkup(entries, total) {
  if (!entries.length || total <= 0) {
    return '<div class="empty-state">No expense data to display yet.</div>';
  }

  const colors = [
    "#6366F1",
    "#14B8A6",
    "#F59E0B",
    "#EC4899",
    "#8B5CF6",
    "#06B6D4",
    "#F97316",
    "#84CC16"
  ];

  let currentAngle = 0;

  const gradientParts = entries.map(([name, value], index) => {
    const percentage = (value / total) * 100;
    const start = currentAngle;
    currentAngle += percentage;

    return {
      name,
      value,
      percentage,
      color: colors[index % colors.length],
      start,
      end: currentAngle
    };
  });

  const gradient = gradientParts
    .map(item =>
      `${item.color} ${item.start}% ${item.end}%`
    )
    .join(", ");

  const legend = gradientParts.map(item => `
    <div class="pie-legend-item">
      <span
        class="pie-swatch"
        style="background:${item.color}">
      </span>

      <span class="pie-category">
        ${safeText(item.name)}
      </span>

      <span class="pie-percentage">
        ${item.percentage.toFixed(1)}%
      </span>

      <strong>${money(item.value)}</strong>
    </div>
  `).join("");

  return `
    <div class="pie-chart-layout">

      <div
        class="pie-chart"
        style="background: conic-gradient(${gradient})"
        role="img"
        aria-label="Expense breakdown by category">

        <div class="pie-chart-center">
          <small>Total Expenses</small>
          <strong>${money(total)}</strong>
        </div>

      </div>

      <div class="pie-legend">
        ${legend}
      </div>

    </div>
  `;
}

// CATEGORY ANALYSIS

function renderAnalysis() {
  const items = readTransactions();
  const entries = categoryTotals(items);

  const expense = entries.reduce(
    (sum, item) => sum + item[1],
    0
  );

  const expenseEl = document.getElementById("analysisExpense");
  const countEl = document.getElementById("categoryCount");
  const chart = document.getElementById("analysisChart");

  if (expenseEl) {
    expenseEl.textContent = money(expense);
  }

  if (countEl) {
    countEl.textContent = String(entries.length);
  }

  if (chart) {
    chart.innerHTML = pieChartMarkup(entries, expense);
  }
}

// CURRENCY CONVERTER

async function fetchExchangeRate() {
  const status = document.getElementById("rateStatus");
  const details = document.getElementById("rateDetails");
  const result = document.getElementById("usdResult");
  const amountInput = document.getElementById("inrAmount");
  const button = document.getElementById("refreshRate");

  if (!status || !details || !result || !amountInput) return;

  button.disabled = true;
  button.textContent = "Loading...";

  status.textContent = "Fetching latest available rate...";

  try {
    const response = await fetch(
      "https://open.er-api.com/v6/latest/INR"
    );

    if (!response.ok) {
      throw new Error("Could not connect to the exchange-rate service.");
    }

    const data = await response.json();

    if (
      data.result !== "success" ||
      !data.rates ||
      !data.rates.USD
    ) {
      throw new Error("Exchange rate is currently unavailable.");
    }

    const rate = Number(data.rates.USD);

    localStorage.setItem(
      CURRENCY_KEY,
      JSON.stringify({
        rate,
        fetchedAt: new Date().toISOString()
      })
    );

    updateUsdResult(rate);

    status.textContent = "Exchange rate updated successfully.";

    details.textContent =
      `1 INR = ${rate.toFixed(6)} USD · Last updated: ${new Date().toLocaleString()}`;

  } catch (error) {
    status.textContent = "Unable to fetch the exchange rate.";

    details.textContent =
      `${error.message} Please check your internet connection and try again.`;

    result.textContent = "$—";

  } finally {
    button.disabled = false;
    button.textContent = "↻ Refresh exchange rate";
  }
}

function updateUsdResult(rate) {
  const amountInput = document.getElementById("inrAmount");
  const result = document.getElementById("usdResult");

  if (!amountInput || !result) return;

  const value = (Number(amountInput.value) || 0) * rate;

  result.textContent = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD"
  }).format(value);
}

function setupCurrency() {
  const button = document.getElementById("refreshRate");

  if (!button) return;

  const input = document.getElementById("inrAmount");

  input.addEventListener("input", () => {
    const saved = JSON.parse(
      localStorage.getItem(CURRENCY_KEY) || "null"
    );

    if (saved && saved.rate) {
      updateUsdResult(saved.rate);
    }
  });

  button.addEventListener("click", fetchExchangeRate);

  const saved = JSON.parse(
    localStorage.getItem(CURRENCY_KEY) || "null"
  );

  if (saved && saved.rate) {
    updateUsdResult(saved.rate);

    document.getElementById("rateStatus").textContent =
      "Using your previously fetched rate.";

    document.getElementById("rateDetails").textContent =
      `1 INR = ${Number(saved.rate).toFixed(6)} USD · Last fetched: ${new Date(saved.fetchedAt).toLocaleString()}`;
  }
}

// INITIALIZE ALL PAGES

document.addEventListener("DOMContentLoaded", () => {
  setupTheme();
  renderSummary();
  renderRecent();
  renderDashboardChart();
  setupTransactionForm();
  setupTransactionHistory();
  renderAnalysis();
  setupCurrency();
});
