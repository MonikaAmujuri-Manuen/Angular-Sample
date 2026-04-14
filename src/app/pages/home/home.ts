import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';  // ✅ ADD THIS
import { Summary } from "../../components/summary/summary";
import { ChartComponent } from "../../components/chart/chart";
import { TransactionList } from "../../components/transaction-list/transaction-list";
import { TransactionService } from '../../services/transaction';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,   // ✅ VERY IMPORTANT
    Summary,
    ChartComponent,
    TransactionList,
    RouterModule
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  constructor(public transactionService: TransactionService) {}
}