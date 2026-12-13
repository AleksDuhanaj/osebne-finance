import { Component, computed, inject, input, output } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FinanceStore, shiftMonth } from '../finance-store';

const monthName = new Intl.DateTimeFormat('sl-SI', { month: 'long', timeZone: 'UTC' });

@Component({
  selector: 'app-month-picker',
  imports: [MatFormFieldModule, MatInputModule],
  template: `
    <div class="period-control" role="group" aria-label="Izbrano obdobje">
      @if (navigation()) {
        <button type="button" class="view-button period-step" aria-label="Prejšnji mesec" (click)="move(-1)">‹</button>
      }
      <mat-form-field class="period-field period-year" appearance="outline" subscriptSizing="dynamic">
        <mat-label>Leto</mat-label>
        <select matNativeControl aria-label="Leto" [value]="year()" (change)="change($any($event.target).value, month())">
          @for (option of years(); track option) { <option [value]="option" [selected]="option === year()">{{ option }}</option> }
        </select>
      </mat-form-field>
      <mat-form-field class="period-field period-month" appearance="outline" subscriptSizing="dynamic">
        <mat-label>Mesec</mat-label>
        <select matNativeControl aria-label="Mesec" [value]="month()" (change)="change(year(), $any($event.target).value)">
          @for (option of months; track option.value) { <option [value]="option.value" [selected]="option.value === month()">{{ option.label }}</option> }
        </select>
      </mat-form-field>
      @if (navigation()) {
        <button type="button" class="view-button period-step" aria-label="Naslednji mesec" (click)="move(1)">›</button>
        <button type="button" class="view-button current-period" (click)="select(store.date().slice(0, 7))">Ta mesec</button>
      } @else if (!store.profile()) {
        <span class="hint">Primer podatkov</span>
      }
    </div>
  `,
  styleUrl: './month-picker.scss',
})
export class MonthPicker {
  readonly store = inject(FinanceStore);
  readonly navigation = input(false);
  readonly monthChange = output<string>();
  readonly year = computed(() => this.store.month().slice(0, 4));
  readonly month = computed(() => this.store.month().slice(5, 7));
  readonly years = computed(() => {
    const current = Number(this.store.date().slice(0, 4));
    const selected = Number(this.year());
    const newest = Math.max(current + 5, selected);
    return Array.from({ length: newest - 1899 }, (_, index) => String(newest - index));
  });
  readonly months = Array.from({ length: 12 }, (_, index) => ({
    value: String(index + 1).padStart(2, '0'),
    label: monthName.format(new Date(Date.UTC(2025, index, 1))),
  }));

  change(year: string, month: string) {
    this.select(year + '-' + month);
  }

  move(offset: number) {
    this.select(shiftMonth(this.store.month(), offset));
  }

  select(period: string) {
    if (!/^(?:19\d{2}|[2-9]\d{3})-(?:0[1-9]|1[0-2])$/.test(period)) return;
    this.store.month.set(period);
    this.monthChange.emit(period);
  }
}
