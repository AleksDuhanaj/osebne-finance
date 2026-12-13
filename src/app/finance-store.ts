import { computed, DestroyRef, inject, Injectable, signal } from '@angular/core';

export interface Transaction {
  id: string;
  description: string;
  category: string;
  cents: number;
  date: string;
}

interface Budget { id: string; category: string; cents: number; month: string }
interface Goal { id: string; name: string; target: number; saved: number }
interface MonthlyRule {
  template: Transaction;
  lastMonth: string;
}

export function shiftMonth(month: string, offset: number) {
  const [year, value] = month.split('-').map(Number);
  const date = new Date(Date.UTC(year, value - 1 + offset, 1));
  return date.toISOString().slice(0, 7);
}

function advanceMonthly(data: FinanceData, asOf: string): FinanceData {
  if (!data.monthly?.length) return data;
  let changed = false;
  const transactions = [...data.transactions];
  const monthly = data.monthly.map(rule => {
    let lastMonth = rule.lastMonth;
    for (let month = shiftMonth(lastMonth, 1); month <= asOf.slice(0, 7); month = shiftMonth(month, 1)) {
      const [year, number] = month.split('-').map(Number);
      const days = new Date(Date.UTC(year, number, 0)).getUTCDate();
      const day = Math.min(days, Number(rule.template.date.slice(-2)));
      const date = month + '-' + String(day).padStart(2, '0');
      if (date > asOf) break;
      const id = rule.template.id + ':' + month;
      if (!transactions.some(tx => tx.id === id)) transactions.push({ ...rule.template, id, date });
      lastMonth = month;
      changed = true;
    }
    return lastMonth === rule.lastMonth ? rule : { ...rule, lastMonth };
  });
  return changed ? { ...data, transactions, monthly } : data;
}

interface FinanceData { transactions: Transaction[]; budgets: Budget[]; goals: Goal[]; monthly?: MonthlyRule[]; bank?: { opening: Record<string, number>; reserve: number } }
interface Profile { name: string; email: string; salt: string; verifier: string }
interface State { accounts: Profile[]; active: string; data: Record<string, FinanceData> }

const storageKey = 'osebne-finance.v1';
const empty = (): FinanceData => ({ transactions: [], budgets: [], goals: [] });
const currency = new Intl.NumberFormat('sl-SI', { style: 'currency', currency: 'EUR' });
export const euro = (cents: number) => currency.format(cents / 100);
export const signedEuro = (amount: number) => (amount > 0 ? '+' : '') + euro(amount);
export function cents(value: string) {
  const clean = value.trim().replace(',', '.');
  return /^\d{1,9}(\.\d{1,2})?$/.test(clean) ? Math.round(Number(clean) * 100) : 0;
}
export function today() {
  const date = new Date();
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}
const fold = (text: string) => text.trim().toLocaleLowerCase('sl');
export const progress = (value: number, target: number) => Math.min(100, 100 * value / target);

function initial(): State {
  const month = today().slice(0, 7);
  const transactions: Transaction[] = [
    { id: 'demo-1', description: 'Plača', category: 'Plača', cents: 220000, date: month + '-01' },
    { id: 'demo-2', description: 'Najemnina', category: 'Stanovanje', cents: -60000, date: month + '-01' },
    { id: 'demo-3', description: 'Nakup živil', category: 'Hrana', cents: -24000, date: month + '-01' },
    { id: 'demo-4', description: 'Prevoz', category: 'Prevoz', cents: -14000, date: month + '-01' },
  ];
  const [year, selectedMonth] = month.split('-').map(Number);
  const expenses = [118000, 104500, 139900, 110700, 121800];
  for (const [index, expense] of expenses.entries()) {
    const date = new Date(year, selectedMonth - 6 + index, 1);
    const previousMonth = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
    transactions.push(
      { id: 'demo-income-' + index, description: 'Mesečni priliv', category: 'Plača', cents: 195000 + index * 5000, date: previousMonth + '-01' },
      { id: 'demo-expense-' + index, description: 'Mesečni izdatki', category: 'Drugo', cents: -expense, date: previousMonth + '-01' },
    );
  }
  return {
    accounts: [], active: '',
    data: {
      demo: {
        transactions,
        budgets: [
          { id: 'budget-1', category: 'Stanovanje', cents: 65000, month },
          { id: 'budget-2', category: 'Hrana', cents: 35000, month },
          { id: 'budget-3', category: 'Prevoz', cents: 20000, month },
        ],
        goals: [{ id: 'goal-1', name: 'Sklad za rezervo', target: 200000, saved: 120000 }],
      },
    },
  };
}

function load(): State {
  try {
    const raw = localStorage.getItem(storageKey);
    if (raw) {
      const state = JSON.parse(raw) as State;
      if (Array.isArray(state.accounts) && state.data && typeof state.active === 'string') {
        return state;
      }
    }
  } catch {
    // The sample workspace is available when browser storage is blocked.
  }
  return initial();
}

async function verifier(password: string, salt: string) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: encoder.encode(salt), iterations: 600000 }, key, 256,
  );
  return Array.from(new Uint8Array(bits), byte => byte.toString(16).padStart(2, '0')).join('');
}

@Injectable({ providedIn: 'root' })
export class FinanceStore {
  private readonly state = signal(load());
  readonly profile = computed(() => this.state().accounts.find(account => account.email === this.state().active));
  readonly data = computed(() => this.state().data[this.profile()?.email ?? 'demo'] ?? empty());
  readonly date = signal(today());
  readonly month = signal(this.date().slice(0, 7));

  constructor() {
    this.syncMonthly();
    const interval = setInterval(() => {
      const date = today();
      if (date !== this.date()) {
        this.date.set(date);
        this.syncMonthly();
      }
    }, 60_000);
    inject(DestroyRef).onDestroy(() => clearInterval(interval));
  }
  readonly monthlyTransactions = computed(() =>
    this.data().transactions.filter(transaction => transaction.date.startsWith(this.month())),
  );
  readonly monthlyBudgets = computed(() => this.data().budgets.filter(budget => budget.month === this.month()));
  readonly income = computed(() => this.monthlyTransactions().reduce((sum, tx) => sum + Math.max(0, tx.cents), 0));
  readonly expenses = computed(() => this.monthlyTransactions().reduce((sum, tx) => sum + Math.max(0, -tx.cents), 0));
  readonly monthToDate = computed(() => this.monthlyTransactions().filter(tx => tx.date <= this.date()));
  readonly bank = computed(() => this.data().bank ?? { opening: {}, reserve: 0 });
  readonly opening = computed(() => this.bank().opening[this.month()] as number | undefined);
  readonly bankIncome = computed(() => this.monthToDate().reduce((sum, tx) => sum + Math.max(0, tx.cents), 0));
  readonly bankSpent = computed(() => this.monthToDate().reduce((sum, tx) => sum + Math.max(0, -tx.cents), 0));
  readonly bankBalance = computed(() => {
    const opening = this.opening();
    return opening === undefined ? undefined : opening + this.bankIncome() - this.bankSpent();
  });
  readonly averageExpenses = computed(() => {
    const current = this.date().slice(0, 7);
    const date = new Date(this.date() + 'T12:00:00');
    const start = new Date(date.getFullYear(), date.getMonth() - 3, 1);
    const first = start.getFullYear() + '-' + String(start.getMonth() + 1).padStart(2, '0');
    const months = new Map<string, number>();
    for (const tx of this.data().transactions) {
      const month = tx.date.slice(0, 7);
      if (month >= first && month < current) {
        months.set(month, (months.get(month) ?? 0) + Math.max(0, -tx.cents));
      }
    }
    const total = [...months.values()].reduce((sum, value) => sum + value, 0);
    if (months.size) return Math.round(total / months.size);
    return this.data().transactions.filter(tx => tx.date.startsWith(current) && tx.date <= this.date())
      .reduce((sum, tx) => sum + Math.max(0, -tx.cents), 0);
  });
  readonly reserveTarget = computed(() => this.averageExpenses() * 3);
  readonly setAsideExample = computed(() => Math.min(
    Math.max(0, this.reserveTarget() - this.bank().reserve),
    Math.max(0, this.bankIncome() - this.bankSpent()),
    Math.max(0, (this.bankBalance() ?? 0) - this.bank().reserve),
    Math.round(this.bankIncome() * 0.1),
  ));
  readonly savingsRate = computed(() => {
    const income = this.income();
    return income ? new Intl.NumberFormat('sl-SI', { style: 'percent', maximumFractionDigits: 1 })
      .format((income - this.expenses()) / income) : '—';
  });
  readonly budgetOverview = computed(() => this.monthlyBudgets().map(budget => ({
    ...budget, spent: this.spent(budget.category),
  })).sort((a, b) => b.spent / b.cents - a.spent / a.cents));
  readonly spending = computed(() => {
    const totals = new Map<string, { category: string; cents: number }>();
    for (const tx of this.monthlyTransactions()) {
      if (tx.cents >= 0) continue;
      const key = fold(tx.category);
      const total = totals.get(key) ?? { category: tx.category, cents: 0 };
      totals.set(key, { category: total.category, cents: total.cents - tx.cents });
    }
    return [...totals.values()].sort((a, b) => b.cents - a.cents);
  });

  private commit(update: (state: State) => State) {
    const next = update(load());
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      throw new Error('Brskalnik ni mogel shraniti spremembe. Preveri nastavitve lokalne shrambe.');
    }
    this.state.set(next);
  }
  private changeData(update: (data: FinanceData) => FinanceData) {
    const owner = this.profile()?.email ?? 'demo';
    this.commit(state => ({ ...state, data: { ...state.data, [owner]: update(state.data[owner] ?? empty()) } }));
  }

  async register(name: string, email: string, password: string) {
    email = fold(email);
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 8) {
      throw new Error('Vnesi ime, veljaven e-naslov in geslo z vsaj 8 znaki.');
    }
    const salt = crypto.randomUUID();
    const account = { name: name.trim(), email, salt, verifier: await verifier(password, salt) };
    this.commit(state => {
      if (state.accounts.some(existing => existing.email === email)) {
        throw new Error('Lokalni račun s tem e-naslovom že obstaja.');
      }
      return { ...state, active: email, accounts: [...state.accounts, account], data: { ...state.data, [email]: empty() } };
    });
  }
  async login(email: string, password: string) {
    const account = load().accounts.find(profile => profile.email === fold(email));
    if (!account || await verifier(password, account.salt) !== account.verifier) {
      throw new Error('E-naslov ali geslo se ne ujema z lokalnim računom.');
    }
    this.commit(state => ({ ...state, active: account.email }));
    this.syncMonthly();
  }
  logout() {
    this.commit(state => ({ ...state, active: '' }));
    this.syncMonthly();
  }

  readonly monthlyRules = computed(() => this.data().monthly ?? []);

  private syncMonthly() {
    try {
      const owner = this.profile()?.email ?? 'demo';
      const data = this.data();
      if (advanceMonthly(data, this.date()) !== data) {
        this.commit(state => ({
          ...state,
          data: { ...state.data, [owner]: advanceMonthly(state.data[owner] ?? empty(), this.date()) },
        }));
      }
    } catch {
      // If storage is unavailable, the next successful open can catch up.
    }
  }

  stopMonthly(id: string) {
    this.changeData(data => ({ ...data, monthly: data.monthly?.filter(rule => rule.template.id !== id) }));
  }

  setOpening(amount: number) {
    const month = this.month();
    this.changeData(data => ({
      ...data,
      bank: { reserve: data.bank?.reserve ?? 0, opening: { ...data.bank?.opening, [month]: amount } },
    }));
  }
  setReserve(amount: number) {
    this.changeData(data => ({ ...data, bank: { opening: data.bank?.opening ?? {}, reserve: amount } }));
  }

  saveTransaction(transaction: Transaction, repeat = false) {
    this.changeData(data => {
      const transactions = [...data.transactions.filter(record => record.id !== transaction.id), transaction];
      if (!repeat) return { ...data, transactions };
      const existing = data.monthly?.find(rule => rule.template.id === transaction.id);
      const rule = { template: transaction, lastMonth: existing?.lastMonth ?? transaction.date.slice(0, 7) };
      const monthly = [...(data.monthly ?? []).filter(item => item.template.id !== transaction.id), rule];
      return advanceMonthly({ ...data, transactions, monthly }, this.date());
    });
  }
  removeTransaction(id: string) {
    this.changeData(data => ({ ...data, transactions: data.transactions.filter(record => record.id !== id) }));
  }
  saveBudget(category: string, amount: number) {
    const month = this.month();
    this.changeData(data => {
      const existing = data.budgets.find(record => record.month === month && fold(record.category) === fold(category));
      const budget = { id: existing?.id ?? crypto.randomUUID(), category, cents: amount, month };
      return { ...data, budgets: [...data.budgets.filter(record => record.id !== budget.id), budget] };
    });
  }
  removeBudget(id: string) {
    this.changeData(data => ({ ...data, budgets: data.budgets.filter(record => record.id !== id) }));
  }
  spent(category: string) {
    return this.spending().find(record => fold(record.category) === fold(category))?.cents ?? 0;
  }
  addGoal(name: string, target: number) {
    const goal = { id: crypto.randomUUID(), name, target, saved: 0 };
    this.changeData(data => ({ ...data, goals: [...data.goals, goal] }));
  }
  contribute(id: string, amount: number) {
    this.changeData(data => ({
      ...data,
      goals: data.goals.map(goal => goal.id === id ? { ...goal, saved: goal.saved + amount } : goal),
    }));
  }
  removeGoal(id: string) {
    this.changeData(data => ({ ...data, goals: data.goals.filter(record => record.id !== id) }));
  }
}
