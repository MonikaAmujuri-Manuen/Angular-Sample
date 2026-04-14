import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TransactionService } from '../../services/transaction';
import { TransactionList } from '../../components/transaction-list/transaction-list';

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [CommonModule, TransactionList],
  template: `
    <div class="page-card">
      <h2>All Transactions</h2>
      <app-transaction-list [showAll]="true"></app-transaction-list>
    </div>
  `,
  styles: [`
    .page-card {
      background: white;
      padding: 20px;
      border-radius: 12px;
    }
  `]
})
export class Transactions {}