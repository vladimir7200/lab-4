"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const accountManager = {
    accounts: [],
    addAccount(account) {
        this.accounts.push(account);
    },
    removeAccountById(accountId) {
        const index = this.accounts.findIndex(acc => acc.id === accountId);
        if (index !== -1) {
            this.accounts.splice(index, 1);
            return true;
        }
        return false;
    },
    getAccounts() {
        return this.accounts;
    },
    getAccountById(id) {
        return this.accounts.find(acc => acc.id === id);
    },
    getSummary(accountId) {
        const account = this.getAccountById(accountId);
        if (!account)
            return { income: 0, expenses: 0, balance: 0 };
        const transactions = account.getTransactions();
        const income = transactions
            .filter(t => t.type === "income")
            .reduce((sum, t) => sum + t.amount, 0);
        const expenses = transactions
            .filter(t => t.type === "expense")
            .reduce((sum, t) => sum + t.amount, 0);
        return {
            income,
            expenses,
            balance: income - expenses,
        };
    },
};
const account = {
    id: 1,
    name: "Личный бюджет",
    transactions: [],
    addTransaction(transaction) {
        this.transactions.push(transaction);
    },
    removeTransactionById(transactionId) {
        const index = this.transactions.findIndex(t => t.id === transactionId);
        if (index !== -1) {
            this.transactions.splice(index, 1);
            return true;
        }
        return false;
    },
    getTransactions() {
        return this.transactions;
    },
};
account.addTransaction({
    id: 1,
    amount: 1000,
    type: "income",
    date: "2023-01-01T00:00:00Z",
    description: "Зарплата за январь",
});
account.addTransaction({
    id: 2,
    amount: 200,
    type: "expense",
    date: "2023-01-05T00:00:00Z",
    description: "Покупка продуктов",
});
account.addTransaction({
    id: 3,
    amount: 150,
    type: "expense",
    date: "2023-01-10T00:00:00Z",
    description: "Оплата коммунальных услуг",
});
accountManager.addAccount(account);
console.log("Список всех бюджетов:", accountManager.getAccounts());
console.log("Список всех бюджетов (подробно):", JSON.stringify(accountManager.getAccounts(), null, 2));
accountManager.removeAccountById(account.id);
console.log("Список всех бюджетов после удаления:", accountManager.getAccounts());
//# sourceMappingURL=index.js.map