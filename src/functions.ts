function calculateTotal(values: number[]): number{
    return values.reduce((sum,val)=> sum + val,0);
}

function calculateAverage(values: number[]): number {
  if (values.length === 0) return 0;
  return calculateTotal(values) / values.length;
}

function formatCurrency(amount: number, symbol: string): string {
  return `${amount} ${symbol}`;
}

function getTopValues(values: number[], count: number): number[] {
  return [...values].sort((a, b) => b - a).slice(0, count);
}

function printSummary(values: number[]): void {
  const total = calculateTotal(values);
  const average = calculateAverage(values);
  console.log(`Всего записей: ${values.length}`);
  console.log(`Сумма: ${total}`);
  console.log(`Среднее: ${average}`);
}

const data = [100,500,1000,1500,2000];

console.log("calculateTotal:", calculateTotal(data));
console.log("calculateAverage:", calculateAverage(data));
console.log("formatCurrency:", formatCurrency(1000, "₽"));
console.log("getTopValues:", getTopValues(data, 2));
printSummary(data);