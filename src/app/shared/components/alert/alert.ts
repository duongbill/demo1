import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type AlertType = 'success' | 'error' | 'warning' | 'info';

@Component({
  selector: 'app-alert',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './alert.html',
  styleUrl: './alert.css'
})
export class AlertComponent {
  @Input() type: AlertType = 'info';
  @Input() message?: string;
  @Input() title?: string;
  @Input() closeable: boolean = false;
  
  isVisible = true;

  close() {
    this.isVisible = false;
  }

  getIcon(): string {
    const icons: { [key in AlertType]: string } = {
      success: '✓',
      error: '✕',
      warning: '⚠',
      info: 'ℹ'
    };
    return icons[this.type];
  }
}
