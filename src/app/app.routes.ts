import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { AddTransaction } from './components/add-transaction/add-transaction';
import { Transactions } from './pages/transactions/transactions';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',   
    pathMatch: 'full'
  },
  {
    path: 'home',
    component: Home
  },
  {
    path: 'add',
    component: AddTransaction
  },
  { path: 'transactions', component: Transactions } 
];
