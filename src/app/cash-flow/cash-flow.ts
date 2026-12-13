import { Component, computed, input } from '@angular/core';
import { euro, signedEuro, Transaction } from '../finance-store';

const monthName = new Intl.DateTimeFormat('sl-SI', { month: 'short' });
@Component({
  selector: 'app-cash-flow',
  templateUrl: './cash-flow.html',
  styleUrl: './cash-flow.scss',
})
export class CashFlow {
  readonly month = input.required<string>();
  readonly transactions = input.required<readonly Transaction[]>();
  readonly euro = euro;
  private readonly compact = new Intl.NumberFormat('sl-SI', { notation: 'compact', maximumFractionDigits: 1, signDisplay: 'exceptZero' });
  shortNet(value: number) {
    return Math.abs(value) < 100000 ? signedEuro(value) : this.compact.format(value / 100) + ' €';
  }
  readonly months = computed(() => {
    const [year, month] = this.month().split('-').map(Number);
    const totals = new Map<string, { income: number; expense: number }>();
    for (const tx of this.transactions()) {
      const key = tx.date.slice(0, 7);
      const entry = totals.get(key) ?? { income: 0, expense: 0 };
      entry.income += Math.max(0, tx.cents);
      entry.expense += Math.max(0, -tx.cents);
      totals.set(key, entry);
    }
    return Array.from({ length: 6 }, (_, index) => {
      const date = new Date(year, month - 6 + index, 1);
      const key = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
      return { key, label: monthName.format(date), ...totals.get(key) ?? { income: 0, expense: 0 } };
    });
  });
  readonly scale = computed(() => Math.max(1, ...this.months().flatMap(({ income, expense }) => [income, expense])));
}
