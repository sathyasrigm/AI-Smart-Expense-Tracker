let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function saveData() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

/* LOGIN & REGISTER */
function register() {
    let user = regUser.value;
    let pass = regPass.value;
    localStorage.setItem("user", JSON.stringify({ user, pass }));
    alert("Registered Successfully");
    window.location = "index.html";
}

function login() {
    let user = loginUser.value;
    let pass = loginPass.value;
    let saved = JSON.parse(localStorage.getItem("user"));

    if (saved && saved.user === user && saved.pass === pass) {
        window.location = "dashboard.html";
    } else {
        alert("Invalid Credentials");
    }
}

function logout() {
    window.location = "index.html";
}

/* EXPENSE SYSTEM */
function addExpense() {
    let title = document.getElementById("title").value;
    let amount = parseFloat(document.getElementById("amount").value);
    let category = document.getElementById("category").value;

    if (!title || !amount) return alert("Fill details");

    expenses.push({ title, amount, category });
    saveData();
    loadExpenses();
}

function loadExpenses() {
    let list = document.getElementById("expenseList");
    if (!list) return;

    list.innerHTML = "";
    let total = 0;

    expenses.forEach((exp, index) => {
        total += exp.amount;

        let li = document.createElement("li");
        li.innerHTML = `
            ${exp.title} - ₹${exp.amount} (${exp.category})
            <div>
                <button onclick="deleteExpense(${index})">❌</button>
            </div>
        `;
        list.appendChild(li);
    });

    document.getElementById("totalAmount").innerText = total;
    document.getElementById("totalCount").innerText = expenses.length;
}

function deleteExpense(index) {
    expenses.splice(index, 1);
    saveData();
    loadExpenses();
}

/* SEARCH */
function searchExpense() {
    let value = search.value.toLowerCase();
    let items = document.querySelectorAll("li");

    items.forEach(item => {
        item.style.display = item.innerText.toLowerCase().includes(value)
            ? "flex"
            : "none";
    });
}

/* FILTER */
function filterCategory() {
    let value = filter.value;
    let items = document.querySelectorAll("li");

    items.forEach(item => {
        item.style.display =
            value === "All" || item.innerText.includes(value)
                ? "flex"
                : "none";
    });
}

/* DARK MODE */
function toggleDarkMode() {
    document.body.classList.toggle("dark");
}

loadExpenses();
/* USERNAME */
let userData = JSON.parse(localStorage.getItem("user"));
if (userData && document.getElementById("username")) {
    document.getElementById("username").innerText = userData.user;
}

/* DATE & TIME */
function updateTime() {
    let now = new Date();
    document.getElementById("dateTime").innerText = now.toLocaleString();
}
setInterval(updateTime, 1000);
updateTime();

/* BUDGET SYSTEM */
let budget = localStorage.getItem("budget") || 0;

function setBudget() {
    budget = document.getElementById("budgetInput").value;
    localStorage.setItem("budget", budget);
    updateBudget();
}

function updateBudget() {
    let total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    let percent = (total / budget) * 100;

    let bar = document.getElementById("progressBar");
    if (!bar) return;

    bar.style.width = percent + "%";

    if (percent > 100) {
        bar.style.background = "red";
        document.getElementById("budgetStatus").innerText =
            "⚠ Budget Exceeded!";
    } else {
        bar.style.background = "#22c55e";
        document.getElementById("budgetStatus").innerText =
            "Budget Under Control 👍";
    }
}

/* TOP CATEGORY */
function calculateTopCategory() {
    let categoryTotals = {};

    expenses.forEach(exp => {
        categoryTotals[exp.category] =
            (categoryTotals[exp.category] || 0) + exp.amount;
    });

    let top = Object.keys(categoryTotals).reduce((a, b) =>
        categoryTotals[a] > categoryTotals[b] ? a : b, "-");

    if (document.getElementById("topCategory"))
        document.getElementById("topCategory").innerText = top;
}

/* AI INSIGHT */
function generateAIInsight() {
    let total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    let message = "Your finances look good 👍";

    if (total > 5000)
        message = "⚠ High spending detected this month!";
    if (total > 10000)
        message = "🚨 Critical spending! Immediate control needed.";

    let insight = document.getElementById("aiInsight");
    if (insight) insight.innerText = message;
}

/* CLEAR ALL */
function clearAll() {
    if (confirm("Delete all expenses?")) {
        localStorage.removeItem("expenses");
        expenses = [];
        location.reload();
    }
}

/* EXTEND LOAD FUNCTION */
function loadExpenses() {
    let list = document.getElementById("expenseList");
    if (!list) return;

    list.innerHTML = "";
    let total = 0;

    expenses.forEach((exp, index) => {
        total += exp.amount;

        let li = document.createElement("li");
        li.innerHTML = `
            ${exp.title} - ₹${exp.amount} (${exp.category})
            <button onclick="deleteExpense(${index})">❌</button>
        `;
        list.appendChild(li);
    });

    document.getElementById("totalAmount").innerText = total;
    document.getElementById("totalCount").innerText = expenses.length;

    calculateTopCategory();
    generateAIInsight();
    updateBudget();
}

loadExpenses();