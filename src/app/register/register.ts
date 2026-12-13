import { Component, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';
import { PageTitle } from '../page-title/page-title';
import { Field } from '../field/field';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FinanceStore } from '../finance-store';
@Component({
  selector: 'app-register',
  imports: [FormsModule, PageTitle, Field, MatCardModule, MatButtonModule, RouterModule],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  name = "";
  private readonly store = inject(FinanceStore);
  private readonly router = inject(Router);
  email = '';
  password = '';
  busy = false;
  error = '';
  async submit() {
    if (this.busy) return;
    this.error = '';
    this.busy = true;
    try {
      await this.store.register(this.name, this.email, this.password);
      await this.router.navigateByUrl('/pregled');
    } catch (error) {
      this.error = error instanceof Error ? error.message : 'Postopka ni bilo mogoče dokončati.';
    } finally {
      this.busy = false;
    }
  }
}
