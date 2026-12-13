import { Component, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faWallet,
  faGaugeHigh,
  faRightLeft,
  faChartPie,
  faChartLine,
  faBuildingColumns,
  faSeedling,
  faBullseye,
  faUser,
} from '@fortawesome/free-solid-svg-icons';
import { FinanceStore } from '../finance-store';
@Component({
  selector: 'app-header',
  imports: [RouterModule, MatToolbarModule, FontAwesomeModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  readonly store = inject(FinanceStore);
  private readonly router = inject(Router);
  error = '';

  logout() {
    try {
      this.store.logout();
      this.error = '';
      void this.router.navigateByUrl('/prijava');
    } catch (error) {
      this.error = (error as Error).message;
    }
  }

  readonly wallet = faWallet;
  readonly overview = faGaugeHigh;
  readonly transfers = faRightLeft;
  readonly chart = faChartPie;
  readonly analytics = faChartLine;
  readonly bank = faBuildingColumns;
  readonly investing = faSeedling;
  readonly target = faBullseye;
  readonly user = faUser;
}
