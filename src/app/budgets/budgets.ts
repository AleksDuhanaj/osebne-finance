import { Component, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { PageTitle } from '../page-title/page-title';
import { Field } from '../field/field';
import { FormsModule } from '@angular/forms';
import { cents, euro, FinanceStore, progress } from '../finance-store';
import { MonthPicker } from '../month-picker/month-picker';
@Component({
  selector: 'app-budgets',
  imports: [FormsModule, MonthPicker, PageTitle, Field, MatCardModule, MatButtonModule, MatProgressBarModule],
  templateUrl: './budgets.html',
  styleUrl: './budgets.scss',
})
export class Budgets {
  readonly store = inject(FinanceStore);
  readonly euro = euro;
  readonly progress = progress;
  category = '';
  amount = '0.00';
  error = '';
  save() {
    const amount = cents(this.amount);
    if (!this.category.trim() || !amount) {
      this.error = 'Vnesi kategorijo in pozitivno mesečno omejitev (največ dve decimalki).';
      return;
    }
    try {
      this.store.saveBudget(this.category.trim(), amount);
      this.category = this.error = '';
      this.amount = '0.00';
    } catch (error) { this.error = (error as Error).message; }
  }
  remove(id: string) {
    if (!confirm('Izbrišem to mesečno omejitev?')) return;
    try { this.store.removeBudget(id); } catch (error) { this.error = (error as Error).message; }
  }
}
