import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TransactionService } from '../../services/transaction';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-add-transaction',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-transaction.html',
  styleUrl: './add-transaction.css',
})
export class AddTransaction {

  title: string = '';
  amount: number = 0;
  type: string = 'income';
  isEditMode: boolean = false;

  constructor(private transactionService: TransactionService, private snackBar: MatSnackBar) {}

  ngOnInit() {
    const selected = this.transactionService.selectedTransaction;

    if (selected) {
      this.title = selected.title;
      this.amount = selected.amount;
      this.type = selected.type;
      this.isEditMode = true;
    }
  }

  addTransaction() {
    const newTx = {
      title: this.title,
      amount: this.amount,
      type: this.type
    };

    const selected = this.transactionService.selectedTransaction;

    if (this.isEditMode && selected?.id != null) {
      this.transactionService.updateTransaction(selected.id, newTx);
    } else {
      this.transactionService.addTransaction(newTx);
    }

    this.transactionService.clearSelectedTransaction();
    this.title = '';
    this.amount = 0;
    this.type = 'income';
    this.isEditMode = false;
  }
onSubmit() {
  const data = {
    title: this.title,
    amount: this.amount,
    type: this.type
  };

  this.transactionService.addTransaction(data);

  // ✅ Show success message
  this.snackBar.open('Transaction added successfully ✅', 'Close', {
    duration: 3000,
    panelClass: ['success-snackbar']
  });

  // ✅ Reset form
  this.title = '';
  this.amount = 0;
  this.type = 'income';
}
}
