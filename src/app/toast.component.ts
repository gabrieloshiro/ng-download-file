import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService } from './toast.service';

@Component({
    selector: 'app-toast',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="toast-container">
      @for (toast of toastService.getToasts()(); track toast.id) {
        <div class="toast toast-{{toast.type}}" (click)="toastService.remove(toast.id)">
          <div class="toast-content">
            <span class="toast-message">{{toast.message}}</span>
            <button class="toast-close" (click)="toastService.remove(toast.id)">×</button>
          </div>
        </div>
      }
    </div>
  `,
    styles: [`
    .toast-container {
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 1000;
      display: flex;
      flex-direction: column;
      gap: 10px;
      max-width: 400px;
    }

    .toast {
      padding: 12px 16px;
      border-radius: 8px;
      color: white;
      font-weight: 500;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      cursor: pointer;
      animation: slideIn 0.3s ease-out;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .toast-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
    }

    .toast-message {
      flex: 1;
      margin-right: 10px;
    }

    .toast-close {
      background: none;
      border: none;
      color: white;
      font-size: 18px;
      cursor: pointer;
      padding: 0;
      line-height: 1;
      opacity: 0.8;
    }

    .toast-close:hover {
      opacity: 1;
    }

    .toast-success {
      background: linear-gradient(135deg, #4CAF50 0%, #45a049 100%);
    }

    .toast-error {
      background: linear-gradient(135deg, #f44336 0%, #d32f2f 100%);
    }

    .toast-info {
      background: linear-gradient(135deg, #2196F3 0%, #1976D2 100%);
    }

    .toast-warning {
      background: linear-gradient(135deg, #FF9800 0%, #F57C00 100%);
    }

    @keyframes slideIn {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }

    @media (max-width: 600px) {
      .toast-container {
        left: 20px;
        right: 20px;
        max-width: none;
      }
    }
  `]
})
export class ToastComponent {
    protected toastService = inject(ToastService);
}
