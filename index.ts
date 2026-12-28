import { BudgetTracker } from "./namespaces/BudgetTracker/BudgetTracker";

namespace App {

    export function init() {
        BudgetTracker.UI.showBudget();
        BudgetTracker.Finances.addExpense("test", 5000);
    }
}


App.init();
