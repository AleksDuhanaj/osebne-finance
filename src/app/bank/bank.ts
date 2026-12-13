import { Component, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatCardModule } from '@angular/material/card';
import { Field } from '../field/field';
import { cents, euro, FinanceStore } from '../finance-store';
import { MonthPicker } from '../month-picker/month-picker';
import { PageTitle } from '../page-title/page-title';

@Component({
  selector: 'app-bank',
  imports: [FormsModule, MatButtonModule, MatCardModule, MatProgressBarModule, Field, MonthPicker, PageTitle],
  templateUrl: './bank.html',
  styleUrl: './bank.scss',
})
export class Bank {
  readonly store = inject(FinanceStore);
  readonly euro = euro;
  readonly available = computed(() => {
    const balance = this.store.bankBalance();
    return balance === undefined ? undefined : balance - this.store.bank().reserve;
  });
  openingAmount = '0.00';
  reserveAmount = '0.00';
  reserveAction = 'add';
  readonly reserveProgress = computed(() => {
    const target = this.store.reserveTarget();
    return target ? Math.min(100, 100 * this.store.bank().reserve / target) : 0;
  });
  openingMessage = '';
  reserveMessage = '';

  saveOpening() {
    const raw = this.openingAmount.trim();
    const unsigned = raw.replace(/^[−-]/, '');
    const amount = cents(unsigned);
    if (!amount && !/^0+(?:[.,]0{1,2})?$/.test(unsigned)) {
      this.openingMessage = 'Vnesi stanje v EUR, na primer 1250,50 ali −120,00.';
      return;
    }
    try {
      this.store.setOpening(/^[−-]/.test(raw) ? -amount : amount);
      this.openingAmount = '0.00';
      this.openingMessage = 'Začetno stanje je shranjeno.';
    } catch (error) { this.openingMessage = (error as Error).message; }
  }

  saveReserve() {
    const raw = this.reserveAmount.trim();
    const amount = cents(raw);
    if (!amount && !/^0+(?:[.,]0{1,2})?$/.test(raw)) {
      this.reserveMessage = 'Vnesi znesek varnostnih prihrankov v EUR, na primer 100,00 ali 0.';
      return;
    }
    const previous = this.store.bank().reserve;
    const updated = this.reserveAction === 'add' ? previous + amount : previous - amount;
    if (!amount || updated < 0) {
      this.reserveMessage = 'Vnesi pozitiven znesek. Med denar za porabo lahko vrneš največ ' + euro(previous) + '.';
      return;
    }
    if (updated > previous && updated > Math.max(0, this.store.bankBalance() ?? 0)) {
      this.reserveMessage = 'Za dodatek najprej vnesi začetno stanje. Na voljo za porabo mora biti dovolj denarja.';
      return;
    }
    try {
      this.store.setReserve(updated);
      this.reserveAmount = '0.00';
      this.reserveMessage = (updated > previous ? 'Na stran dano ' : 'Za porabo na voljo dodatnih ') + euro(amount) + '.';
    } catch (error) { this.reserveMessage = (error as Error).message; }
  }

  amountOrDash(amount: number | undefined) {
    return amount === undefined ? '—' : euro(amount);
  }
}
