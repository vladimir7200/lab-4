let income: number = 75000;
let expenses: number = 52000;
let saving: number = 10000;

let netIncome: number = income - expenses;

let remaining: number = netIncome - saving;
console.log("Общий доход:", income);
console.log("Общие расходы:", expenses);
console.log("Сбережения:", saving);
console.log("Чистый доход (netIncome):", netIncome);
console.log("Оставшаяся сумма (remaining):", remaining);