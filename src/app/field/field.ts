import { Component, input, model } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-field',
  imports: [MatFormFieldModule, MatInputModule],
  templateUrl: './field.html',
  styleUrl: './field.scss',
})
export class Field {
  readonly label = input.required<string>();
  readonly kind = input('text');
  readonly value = model('');
  readonly autocomplete = input('off');
  readonly openCalendar = input(false);
  readonly centEntry = input(false);

  updateValue(control: HTMLInputElement) {
    if (!this.centEntry()) {
      this.value.set(control.value);
      return;
    }
    const digits = control.value.replace(/\D/g, '').replace(/^0+(?=\d)/, '');
    const negative = (control.value.match(/[-−]/g)?.length ?? 0) % 2 !== 0;
    this.writeAmount(control, digits.length <= 11 ? digits : this.value().replace(/\D/g, ''), negative);
  }

  pasteAmount(event: ClipboardEvent, control: HTMLInputElement) {
    if (!this.centEntry()) return;
    const text = event.clipboardData?.getData('text').trim() ?? '';
    const match = /^([-−]?)(\d{1,9})(?:[.,](\d{1,2}))?$/.exec(text);
    if (!match) {
      event.preventDefault();
      return;
    }
    event.preventDefault();
    this.writeAmount(control, match[2] + (match[3] ?? '').padEnd(2, '0'), Boolean(match[1]));
  }

  private writeAmount(control: HTMLInputElement, digits: string, negative: boolean) {
    const padded = digits.replace(/^0+(?=\d)/, '').padStart(3, '0');
    const formatted = (negative ? '-' : '') + padded.slice(0, -2) + '.' + padded.slice(-2);
    control.value = formatted;
    this.value.set(formatted);
    control.setSelectionRange(formatted.length, formatted.length);
  }

  showCalendar(input: HTMLInputElement) {
    if (this.openCalendar() && typeof input.showPicker === 'function') {
      try { input.showPicker(); } catch { /* The browser's native date control remains available. */ }
    }
  }
  readonly inputMode = input('text');
}
