import { Component, inject } from '@angular/core';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { PageTitle } from '../page-title/page-title';
import { Field } from '../field/field';
import { computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { cents, FinanceStore, signedEuro, today, Transaction } from '../finance-store';
import { MonthPicker } from '../month-picker/month-picker';
@Component({
  selector: 'app-transactions',
  imports: [FormsModule, MatAutocompleteModule, MatFormFieldModule, MatInputModule, MonthPicker, PageTitle, Field, MatCardModule, MatButtonModule],
  templateUrl: './transactions.html',
  styleUrl: './transactions.scss',
})
export class Transactions {
  readonly store = inject(FinanceStore);
  readonly euro = signedEuro;
  readonly visible = computed(() => {
    const query = this.query().trim().toLocaleLowerCase('sl');
    return this.store.monthlyTransactions()
      .filter(tx => (this.filter() === 'all' || (tx.cents > 0) === (this.filter() === 'income'))
        && (tx.description + ' ' + tx.category).toLocaleLowerCase('sl').includes(query))
      .sort((a, b) => b.date.localeCompare(a.date));
  });
  readonly categories = computed(() => {
    const names = new Map<string, string>();
    for (const name of ['Plača', 'Hrana', 'Prevoz',
      ...this.store.data().transactions
        .filter(tx => !(tx.id === 'demo-2' && tx.category === 'Stanovanje')
          && !(tx.id.startsWith('demo-expense-') && tx.category === 'Drugo'))
        .map(tx => tx.category)]) {
      if (!names.has(name.toLocaleLowerCase('sl'))) names.set(name.toLocaleLowerCase('sl'), name);
    }
    return [...names.values()].sort((a, b) => a.localeCompare(b, 'sl'));
  });
  readonly monthName = computed(() => new Intl.DateTimeFormat('sl-SI', { month: 'long', year: 'numeric' })
    .format(new Date(this.store.month() + '-01T12:00:00')));
  changeMonth(month: string) {
    if (!this.editing) this.date = month === today().slice(0, 7) ? today() : month + '-01';
  }
  readonly recurring = this.store.monthlyRules;
  stopRecurring(id: string) {
    try { this.store.stopMonthly(id); } catch (error) { this.error = (error as Error).message; }
  }
  readonly query = signal('');
  readonly filter = signal('all');
  editing = '';
  description = '';
  category = '';
  repeat = false;
  amount = '0.00';
  date = this.store.month() === today().slice(0, 7) ? today() : this.store.month() + '-01';
  kind = 'expense';
  error = '';

  edit(tx: Transaction) {
    this.editing = tx.id;
    this.description = tx.description;
    this.category = tx.category;
    this.repeat = false;
    this.amount = (Math.abs(tx.cents) / 100).toFixed(2);
    this.date = tx.date;
    this.kind = tx.cents > 0 ? 'income' : 'expense';
    this.error = '';
  }
  reset() {
    this.editing = this.description = this.category = this.error = '';
    this.amount = '0.00';
    this.date = this.store.month() === today().slice(0, 7) ? today() : this.store.month() + '-01';
    this.kind = 'expense';
    this.repeat = false;
  }
  save() {
    const amount = cents(this.amount);
    const typed = this.category.trim();
    const category = this.categories().find(name => name.toLocaleLowerCase('sl') === typed.toLocaleLowerCase('sl')) ?? typed;
    if (!this.description.trim() || !category || !amount || !/^(?:19\d{2}|[2-9]\d{3})-\d{2}-\d{2}$/.test(this.date)) {
      this.error = 'Vnesi opis, kategorijo, datum in pozitiven znesek (največ dve decimalki).';
      return;
    }
    try {
      this.store.saveTransaction({
        id: this.editing || crypto.randomUUID(), description: this.description.trim(),
        category, date: this.date,
        cents: this.kind === 'income' ? amount : -amount,
      }, !this.editing && this.repeat);
      this.store.month.set(this.date.slice(0, 7));
      this.reset();
    } catch (error) { this.error = (error as Error).message; }
  }
  exportCsv() {
    const rows = this.visible().map(tx => [
      tx.date, csvText(tx.description), csvText(tx.category),
      tx.cents > 0 ? 'Prihodek' : 'Odhodek',
      (tx.cents / 100).toFixed(2).replace('.', ','),
    ].join(';'));
    const csv = ['Datum;Opis;Kategorija;Vrsta;Znesek v EUR', ...rows].join('\r\n');
    const url = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `transakcije-${this.store.month()}.csv`;
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  remove(id: string) {
    if (!confirm('Izbrišem to transakcijo?')) return;
    try {
      this.store.removeTransaction(id);
      if (this.editing === id) this.reset();
    } catch (error) { this.error = (error as Error).message; }
  }
}


// Spreadsheet programs may interpret user-entered text as formulas.
function csvText(value: string) {
  const clean = /^[=+@-]/.test(value.trimStart()) || /^[\t\r\n]/.test(value) ? "'" + value : value;
  return '"' + clean.replaceAll('"', '""') + '"';
}
