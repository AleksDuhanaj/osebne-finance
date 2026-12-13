import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { RouterLink } from '@angular/router';
import { cents, euro, FinanceStore, signedEuro } from '../finance-store';
import { Field } from '../field/field';
import { MetricCard } from '../metric-card/metric-card';
import { MonthPicker } from '../month-picker/month-picker';
import { PageTitle } from '../page-title/page-title';

type Scenario = 'short' | 'balanced' | 'long';
const scenarios = {
  short: { cash: 100, bonds: 0, equity: 0, name: 'Kratkoročni cilj · do 3 leta', detail: 'Pri kratkem roku je glavna prednost dostop do denarja. Primer za primerjavo sta varčevalni račun in vezani depozit z ustreznim rokom.' },
  balanced: { cash: 20, bonds: 50, equity: 30, name: 'Srednjeročni cilj · 3 do 7 let', detail: 'Primer združi likvidni del, razpršene obveznice in manjši delež široko razpršenih delnic. Vrednost skladov lahko pade.' },
  long: { cash: 10, bonds: 20, equity: 70, name: 'Dolgoročni cilj · več kot 7 let', detail: 'Večji del je v široko razpršenem globalnem delniškem skladu, na primer indeksnem ETF. Ta primer predpostavlja, da lahko preneseš večje padce in denarja ne boš potreboval prej.' },
};

const presets: Record<Scenario, { years: string; rates: { low: number; middle: number; high: number } }> = {
  short: { years: '3', rates: { low: -1, middle: 2, high: 4 } },
  balanced: { years: '5', rates: { low: -2, middle: 4, high: 7 } },
  long: { years: '10', rates: { low: -3, middle: 6, high: 9 } },
};

function scenarioForYears(years: number): Scenario {
  return years <= 3 ? 'short' : years <= 7 ? 'balanced' : 'long';
}

@Component({
  selector: 'app-investing',
  imports: [FormsModule, MatButtonModule, MatCardModule, RouterLink, MetricCard, MonthPicker, Field, PageTitle],
  templateUrl: './investing.html',
  styleUrl: './investing.scss',
})
export class Investing {
  readonly store = inject(FinanceStore);
  readonly euro = euro;
  readonly choice = computed(() => scenarioForYears(Number(this.years())));
  readonly amount = signal('0.00');
  readonly scenario = computed(() => scenarios[this.choice()]);
  readonly surplus = computed(() => Math.max(0, this.store.bankIncome() - this.store.bankSpent()));
  readonly freeBalance = computed(() => {
    const balance = this.store.bankBalance();
    return balance === undefined ? undefined : Math.max(0, balance - this.store.bank().reserve);
  });
  readonly reserveGap = computed(() => Math.max(0, this.store.reserveTarget() - this.store.bank().reserve));
  readonly usableSurplus = computed(() => Math.min(this.surplus(), this.freeBalance() ?? 0));
  readonly reserveFirst = computed(() => Math.min(this.reserveGap(), this.usableSurplus()));
  readonly possible = computed(() => this.usableSurplus() - this.reserveFirst());
  readonly base = computed(() => this.amount() === '0.00' ? this.possible() : cents(this.amount()));
  readonly signedEuro = signedEuro;
  readonly calculatorAmount = signal('0.00');
  readonly years = signal('3');
  readonly error = signal('');
  readonly projection = signal<{ principal: number; years: number; rates: typeof presets[Scenario]['rates'] } | null>(null);
  readonly forecast = computed(() => {
    const input = this.projection();
    if (!input) return [];
    const marks = [...new Set(Array.from({ length: 6 }, (_, index) => Math.round(input.years * index / 5)))];
    return marks.map(year => {
      const value = (rate: number) => Math.round(input.principal * (1 + rate / 100) ** year);
      return { year, low: value(input.rates.low), middle: value(input.rates.middle), high: value(input.rates.high) };
    });
  });
  readonly finalPoint = computed(() => this.forecast().at(-1));
  readonly forecastMax = computed(() => Math.max(1, ...this.forecast().map(row => row.high)));

  selectScenario(choice: Scenario) {
    this.years.set(presets[choice].years);
  }

  calculate() {
    const raw = this.calculatorAmount().trim();
    const principal = raw === '0.00' ? this.base() : cents(raw);
    const years = Number(this.years());
    if (!principal || !/^\d+$/.test(this.years().trim()) || years < 1 || years > 50) {
      this.error.set('Vnesi pozitiven znesek in rok od 1 do 50 let.');
      return;
    }
    this.error.set('');
    this.inspected.set(null);
    this.projection.set({ principal, years, rates: presets[scenarioForYears(years)].rates });
  }
  readonly chartScenarios = [
    { key: 'low', label: 'Nižji scenarij' },
    { key: 'middle', label: 'Osnovni scenarij' },
    { key: 'high', label: 'Višji scenarij' },
  ] as const;
  readonly inspected = signal<{ label: string; year: number; rate: number; value: number; gain: number } | null>(null);

  inspect(label: string, year: number, rate: number, value: number) {
    const principal = this.projection()?.principal ?? 0;
    this.inspected.set({ label, year, rate, value, gain: value - principal });
  }

  readonly allocation = computed(() => {
    const base = this.base();
    const { cash, bonds } = this.scenario();
    const cashAmount = Math.floor(base * cash / 100);
    const bondAmount = Math.floor(base * bonds / 100);
    return { cash: cashAmount, bonds: bondAmount, equity: base - cashAmount - bondAmount };
  });
}
