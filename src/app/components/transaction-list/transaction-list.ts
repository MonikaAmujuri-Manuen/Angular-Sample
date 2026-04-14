import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TransactionService } from '../../services/transaction';
import { Router } from '@angular/router';
import { LucideAngularModule } from 'lucide-angular';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FormsModule } from '@angular/forms';
import { Input } from '@angular/core';
import { RouterModule } from '@angular/router';


@Component({
  selector: 'app-transaction-list',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, FormsModule, RouterModule],
  templateUrl: './transaction-list.html',
  styleUrl: './transaction-list.css'
})
export class TransactionList {

  transactions: any[] = [];

  isModalOpen = false;
  editData: any = {};
  selectedId: number | null = null;
  searchText: string = '';
filterType: string = 'all';
setFilter(type: string) {
  this.filterType = type;
  this.applyFilters();

}

  @Input() showAll = false;


  constructor(
    private transactionService: TransactionService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  allTransactions: any[] = [];

ngOnInit() {
  this.transactionService.transactions$.subscribe(data => {
    this.allTransactions = data || [];   
    this.applyFilters();                 
  });
}

  deleteTransaction(id: number) {
    this.transactionService.deleteTransaction(id);
    this.snackBar.open('Transaction deleted successfully', 'Close', {
  duration: 3000
});
  }

  editTransaction(transaction: any) {
  this.isModalOpen = true;

  this.editData = { ...transaction }; // clone data
  this.selectedId = transaction.id;
}
closeModal() {
  this.isModalOpen = false;
}

updateTransaction() {
  if (!this.selectedId) return;

  this.transactionService.updateTransaction(this.selectedId, this.editData);

  this.snackBar.open('Transaction updated successfully ✏️', 'Close', {
    duration: 3000
  });

  this.closeModal();
}

applyFilters() {
  let filtered = [...this.allTransactions];

  //  Search
  if (this.searchText && this.searchText.trim() !== '') {
    filtered = filtered.filter(t =>
      t.title.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  //  Type filter
  if (this.filterType !== 'all') {
    filtered = filtered.filter(t => t.type === this.filterType);
  }

  // IMPORTANT: always assign
  this.transactions = this.showAll
    ? [...filtered].reverse()
    : [...filtered].slice(-3).reverse();
}

}
