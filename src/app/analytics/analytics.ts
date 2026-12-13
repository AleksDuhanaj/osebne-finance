import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { CashFlow } from '../cash-flow/cash-flow';
import { euro, signedEuro, FinanceStore } from '../finance-store';
import { MetricCard } from '../metric-card/metric-card';
import { MonthPicker } from '../month-picker/month-picker';
import { PageTitle } from '../page-title/page-title';

const colors = ['#b79cff', '#42dfad', '#ff926b', '#64b9ff', '#f2d35e', '#f58bd1', '#a8dd69', '#ff798b', '#74dbe7', '#e3b18d', '#a2a9fa', '#f2f1e7'];

@Component({
  selector: 'app-analytics',
  imports: [RouterLink, MatCardModule, CashFlow, MetricCard, MonthPicker, PageTitle],
  templateUrl: './analytics.html',
  styleUrl: './analytics.scss',
})
export class Analytics {
  readonly store = inject(FinanceStore);
  readonly euro = euro;
  readonly signedEuro = signedEuro;
  readonly previous = computed(() => {
    const [year, month] = this.store.month().split('-').map(Number);
    const date = new Date(year, month - 2, 1);
    const prefix = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
    const records = this.store.data().transactions.filter(tx => tx.date.startsWith(prefix));
    return {
      available: records.length > 0,
      income: records.reduce((sum, tx) => sum + Math.max(0, tx.cents), 0),
      expenses: records.reduce((sum, tx) => sum + Math.max(0, -tx.cents), 0),
    };
  });

  readonly categoryColumns = computed(() => {
    const totals = new Map<string, { key: string; label: string; amount: number; count: number; color: string }>();
    for (const tx of this.store.monthlyTransactions()) {
      const positive = tx.cents > 0;
      const name = tx.category.toLocaleLowerCase('sl');
      const key = name + (positive ? ':plus' : ':minus');
      const entry = totals.get(key) ?? {
        key, label: tx.category, amount: 0, count: 0, color: this.categoryColor(name),
      };
      entry.amount += tx.cents;
      entry.count++;
      totals.set(key, entry);
    }
    return [...totals.values()].sort((a, b) => b.amount - a.amount);
  });
  readonly scale = computed(() => Math.max(1, ...this.categoryColumns().map(category => Math.abs(category.amount))));
  readonly largestExpenses = computed(() => this.store.monthlyTransactions()
    .filter(tx => tx.cents < 0).sort((a, b) => a.cents - b.cents).slice(0, 5));

  readonly categoryPalette = computed(() => {
    const names = [...new Set(this.store.monthlyTransactions().map(tx => tx.category.toLocaleLowerCase('sl')))].sort();
    return new Map(names.map((name, index) => [name, colors[index] ?? `hsl(${index * 137.508 % 360} 80% 70%)`]));
  });

  categoryColor(name: string) {
    return this.categoryPalette().get(name.toLocaleLowerCase('sl')) ?? colors[0];
  }

  readonly mode = signal<'expense' | 'income'>('expense');
  readonly categoryTotal = computed(() => this.mode() === 'expense' ? this.store.expenses() : this.store.income());
  readonly net = computed(() => this.store.income() - this.store.expenses());
  readonly categories = computed(() => {
    const totals = new Map<string, { category: string; cents: number }>();
    for (const tx of this.store.monthlyTransactions()) {
      if ((tx.cents > 0) !== (this.mode() === 'income')) continue;
      const key = tx.category.toLocaleLowerCase('sl');
      const entry = totals.get(key) ?? { category: tx.category, cents: 0 };
      entry.cents += Math.abs(tx.cents);
      totals.set(key, entry);
    }
    const spending = [...totals.values()].sort((a, b) => b.cents - a.cents);
    const top = spending.slice(0, 6);
    if (spending.length > 6) {
      top.splice(5, 1, {
        category: 'Preostale kategorije',
        cents: spending.slice(5).reduce((sum, item) => sum + item.cents, 0),
      });
    }
    const total = this.categoryTotal();
    return top.map((item) => ({ ...item, color: item.category === 'Preostale kategorije' ? '#a7adbd' : this.categoryColor(item.category), share: item.cents / total * 100 }));
  });

  readonly chartBackground = computed(() => {
    let end = 0;
    const stops = this.categories().map(({ color, share }) => {
      const start = end;
      end += share;
      return `${color} ${start}% ${end}%`;
    });
    return stops.length ? `conic-gradient(${stops.join(', ')})` : '#2b2c40';
  });

  comparison(current: number, previous: number) {
    if (!this.previous().available) return 'Brez podatkov za prejšnji mesec';
    const difference = current - previous;
    return (difference > 0 ? '+' : '') + euro(difference) + ' glede na prejšnji mesec';
  }
}
