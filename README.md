# 💰 FinTrack – Personal Finance Tracker

A simple, responsive, and user-friendly web application designed to help users manage their personal finances by tracking income, expenses, and financial activities in one place.

FinTrack allows users to record transactions, monitor their spending habits, analyse expenses by category, and convert currencies. It provides a clean dashboard with financial summaries to help users understand and manage their money more effectively.

---

## 🌟 Project Overview

Managing personal finances is an important part of everyday life. Keeping track of income and expenses manually can be difficult and time-consuming.

**FinTrack** provides a simple digital solution where users can:

- Record their income and expenses.
- View all transactions in one place.
- Update or delete existing transactions.
- Analyse expenses based on categories.
- Calculate total income, expenses, and balance.
- Convert Indian Rupees (INR) into US Dollars (USD).
- Switch between dark and light themes.
- Export transaction records as a CSV file.

The application uses browser LocalStorage to save transaction details, allowing users to access their data even after refreshing the page.

---

## ✨ Features

### 1. 📊 Dashboard
- Displays total income.
- Displays total expenses.
- Shows the available balance.
- Provides a quick overview of financial activities.
- Displays recent transactions.

### 2. ➕ Add Transaction
- Add new income or expense records.
- Enter transaction descriptions.
- Specify transaction amounts.
- Select transaction categories.
- Choose transaction dates.
- Edit existing transaction details.

### 3. 📋 Transaction History
- View all recorded transactions.
- Search transactions.
- Filter transactions by type or category.
- Edit transaction details.
- Delete unwanted transactions.
- Export transaction records as CSV.

### 4. 📈 Expense Analysis
- View category-wise expense summaries.
- Understand spending patterns.
- Identify categories with higher expenses.
- View graphical representations of expenses.

### 5. 💱 Currency Converter
- Convert INR into USD.
- Fetch exchange-rate information using an external currency API.
- Calculate the converted amount.

### 6. 🌙 Dark and Light Mode
- Switch between dark and light themes.
- Improve the user experience in different lighting conditions.

### 7. 💾 Local Data Storage
- Stores transaction records using browser LocalStorage.
- Retains saved transactions after refreshing the page.
- Does not require a database server.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Structure of web pages |
| CSS3 | Styling and responsive design |
| JavaScript | Application logic and functionality |
| LocalStorage | Storing transaction data |
| Chart.js / CSS / JavaScript | Expense visualisation, depending on implementation |
| Exchange Rate API | Fetching currency exchange rates |

---

## 📁 Project Structure

```text
Income-Expense-Tracker/
│
├── index.html
│
├── add-transaction.html
│
├── transactions.html
│
├── analysis.html
│
├── currency.html
│
├── style.css
│
├── script.js
│
├── assets/
│   └── (Project images and other assets)
│
└── README.md
```

---

## 🚀 How to Run the Project

### Step 1: Clone the Repository

```bash
git clone https://github.com/abhinayakuchi-source/FinTrack-Personal-Finance-Tracker.git
```

### Step 2: Open the Project Folder

```bash
cd FinTrack-Personal-Finance-Tracker
```

### Step 3: Run the Application

Open the `index.html` file in your web browser.

You can also open the project using Visual Studio Code and run it with the Live Server extension.

**Note:** An internet connection is required for fetching live currency exchange rates.

---

## ⚙️ How It Works

1. The user opens the dashboard.
2. The user adds income or expense transactions.
3. JavaScript validates and processes the entered information.
4. Transaction details are stored in browser LocalStorage.
5. The dashboard updates the financial summary.
6. The analysis page displays category-wise expense information.
7. Users can search, filter, edit, delete, and export transactions.
8. The currency converter fetches the latest available exchange-rate information from an external API.

---

## 📸 Screenshots

Add your actual project screenshots in this section after capturing them.

| Page | Screenshot |
|---|---|
| Dashboard | Add dashboard screenshot here |
| Add Transaction | Add transaction form screenshot here |
| Transaction History | Add transaction history screenshot here |
| Expense Analysis | Add analysis screenshot here |
| Currency Converter | Add currency converter screenshot here |

To display an image in this README, upload it to your repository and use:

```markdown
![Dashboard](assets/dashboard.png)
```

---

## 🌐 Live Demo

**Live Project:**  
[FinTrack – Personal Finance Tracker]([https://abhinayakuchi-source.github.io/FinTrack-Personal-Finance-Tracker/](https://abhinayakuchi-source.github.io/FinTrack-Personal-Finance-Tracker/?utm_source=chatgpt.com))

*The link will work after successfully enabling GitHub Pages for this repository.*

---

## 🎯 Project Objectives

- Develop a practical personal finance management application.
- Understand how HTML, CSS, and JavaScript work together.
- Implement CRUD operations (Create, Read, Update, Delete).
- Learn browser-based data storage using LocalStorage.
- Work with external APIs to retrieve currency exchange rates.
- Create interactive and user-friendly web interfaces.
- Understand data visualisation and financial summaries.

---

## 🔮 Future Enhancements

- Monthly and yearly financial reports.
- Personal budget management.
- Budget limit notifications.
- Additional currency conversion options.
- PDF report generation.
- Improved mobile responsiveness.
- Cloud database integration.
- User authentication and individual accounts.

---

## ⚠️ Limitations

- Transaction data is stored locally in the browser.
- Data is not automatically synchronised across different devices.
- Clearing browser storage may remove saved transaction records.
- Currency conversion requires an internet connection and depends on the external API.

---

## 👩‍💻 Developer

**Kuchi Abhinaya**  
B.Tech – Artificial Intelligence and Data Science  
Prathyusha Engineering College

GitHub: [abhinayakuchi-source](https://github.com/abhinayakuchi-source)

---

## 📜 License

This project is developed for educational and learning purposes.

---

⭐ If you find this project useful, consider giving the repository a star!
