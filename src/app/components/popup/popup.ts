import { Component, computed, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'my-popup',
  imports: [CommonModule],
  templateUrl: './popup.html',
  styleUrl: './popup.css',
  host: {
    '[class.opened]': 'isOpened()',
  },
})
export class Popup {
  readonly message = input('');
  readonly closed = output<void>();

  readonly isOpened = computed(() => !!this.message());
}
what 