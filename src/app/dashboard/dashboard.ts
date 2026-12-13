import { Component, computed, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { RouterModule } from '@angular/router';
import { PageTitle } from '../page-title/page-title';
import { MetricCard } from '../metric-card/metric-card';
import { euro, FinanceStore, progress } from '../finance-store';
import { MonthPicker } from '../month-picker/month-picker';
import { CashFlow } from '../cash-flow/cash-flow';
@Component({
  selector: 'app-dashboard',
  imports: [CashFlow, MonthPicker, PageTitle, MetricCard, MatCardModule, MatProgressBarModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  readonly store = inject(FinanceStore);
  readonly recent = computed(() => [...this.store.monthlyTransactions()]
    .sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4));
  readonly euro = euro;
  readonly progress = progress;
  readonly share = (amount: number) => progress(amount, this.store.expenses());
}
