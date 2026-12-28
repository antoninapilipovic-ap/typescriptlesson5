
export namespace BudgetTracker {

    export namespace Finances {

        const STORAGE_KEY = "expenses";

        export function addExpense(expense: string, amount: number): void {
            const expenses = getAllExpenses();

            if(expenseExists(expense, expenses)) {
                return;
            }

            expenses.push({expense: expense, amount: amount})
            saveExpenses(expenses);
        }

        function expenseExists(expense: string, expenses: Expense[]): boolean {
            return expenses.some(e => e.expense.toLowerCase() === expense);
        }

        function saveExpenses(expenses: Expense []): void {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
        }

        type Expense = {
            expense: string;
            amount: number;
        }

        export function getAllExpenses(): Expense[] {
            const data = localStorage.getItem(STORAGE_KEY);
            return data ? JSON.parse(data) as Expense[] : [];
        }

    }


    export namespace UI {

        import getAllExpenses = BudgetTracker.Finances.getAllExpenses;

        export function showBudget(): void {
            const data = getAllExpenses();

            data.forEach((expense) => {
                const budgetDiv = document.getElementById("personalBudget") as HTMLDivElement;
                budgetDiv.innerHTML += `<p>${expense.expense}: ${expense.amount}</p>`;
            });
        }
    }
}
