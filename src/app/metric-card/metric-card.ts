import { Component, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
@Component({
  selector: 'app-metric-card',
  imports: [MatCardModule],
  templateUrl: './metric-card.html',
  styleUrl: './metric-card.scss',
})
export class MetricCard {
  readonly label = input.required<string>();
  readonly amount = input.required<string>();
  readonly note = input.required<string>();
  readonly tone = input('');
}
