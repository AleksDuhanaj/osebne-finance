import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { PageTitle } from '../page-title/page-title';
@Component({
  selector: 'app-about',
  imports: [PageTitle, MatCardModule],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {}
