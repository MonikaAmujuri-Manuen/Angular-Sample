import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {

  private apiUrl = 'http://localhost:5000/api/transactions';

  private transactionsSubject = new BehaviorSubject<any[]>([]);
  transactions$ = this.transactionsSubject.asObservable();
  selectedTransaction: any | null = null;

  constructor(private http: HttpClient) {
  this.loadTransactions();
}

  //  LOAD from backend

loading = new BehaviorSubject<boolean>(true);
loading$ = this.loading.asObservable();

loadTransactions() {
  this.loading.next(true);

  this.http.get<any[]>(this.apiUrl).subscribe(data => {
    this.transactionsSubject.next(data);
    this.loading.next(false);
  });
}

  //  ADD
  addTransaction(tx: any) {
    this.http.post(this.apiUrl, tx).subscribe(() => {
      this.clearSelectedTransaction();
      this.loadTransactions();  // refresh
    });
  }

  //  DELETE
  deleteTransaction(id: number) {
    this.http.delete(`${this.apiUrl}/${id}`).subscribe(() => {
      this.loadTransactions();
    });
  }

  setSelectedTransaction(transaction: any) {
    this.selectedTransaction = transaction;
  }

  clearSelectedTransaction() {
    this.selectedTransaction = null;
  }

  //  UPDATE
  updateTransaction(id: number, data: any) {
    this.http.put(`${this.apiUrl}/${id}`, data).subscribe(() => {
      this.clearSelectedTransaction();
      this.loadTransactions();
    });
  }
}
