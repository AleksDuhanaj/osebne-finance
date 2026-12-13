import { Component, computed, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { PageTitle } from '../page-title/page-title';
import { MetricCard } from '../metric-card/metric-card';
import { Field } from '../field/field';
import { FormsModule } from '@angular/forms';
import { cents, euro, FinanceStore, progress } from '../finance-store';
@Component({
  selector: 'app-goals',
  imports: [FormsModule, PageTitle, MetricCard, Field, MatCardModule, MatButtonModule, MatProgressBarModule],
  templateUrl: './goals.html',
  styleUrl: './goals.scss',
})
export class Goals {
  readonly store = inject(FinanceStore);
  readonly euro = euro;
  readonly progress = progress;
  readonly savedTotal = computed(() => this.store.data().goals.reduce((sum, goal) => sum + goal.saved, 0));
  readonly remainingTotal = computed(() => this.store.data().goals.reduce((sum, goal) => sum + Math.max(0, goal.target - goal.saved), 0));
  readonly finished = computed(() => this.store.data().goals.filter(goal => goal.saved >= goal.target).length);
  readonly percent = (saved: number, target: number) => Math.round(progress(saved, target));
  readonly quickAmounts = [10, 25, 50];
  name = '';
  amount = '0.00';
  error = '';
  contributionError = '';
  contributing = '';
  contribution = '0.00';
  save() {
    const target = cents(this.amount);
    if (!this.name.trim() || !target) {
      this.error = 'Vnesi naziv in pozitiven ciljni znesek (največ dve decimalki).';
      return;
    }
    try {
      this.store.addGoal(this.name.trim(), target);
      this.name = this.error = '';
      this.amount = '0.00';
    } catch (error) { this.error = (error as Error).message; }
  }
  addContribution(id: string) {
    const amount = cents(this.contribution);
    if (!amount) {
      this.contributionError = 'Vnesi pozitiven znesek (največ dve decimalki).';
      return;
    }
    try {
      this.store.contribute(id, amount);
      this.contributing = this.contributionError = '';
      this.contribution = '0.00';
    } catch (error) { this.contributionError = (error as Error).message; }
  }
  remove(id: string) {
    if (!confirm('Izbrišem ta cilj in njegov privarčevani znesek?')) return;
    try { this.store.removeGoal(id); } catch (error) { this.error = (error as Error).message; }
  }
}
