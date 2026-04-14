import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TransactionService } from '../../services/transaction';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-chart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './chart.html',
  styleUrl: './chart.css'
})
export class ChartComponent {

  chart: any;

  constructor(private transactionService: TransactionService) {}

  ngOnInit() {
    this.transactionService.transactions$.subscribe(data => {
      this.createChart(data);
    });
  }

  createChart(transactions: any[]) {

    const income = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const expense = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const balance = income - expense;

    if (this.chart) {
      this.chart.destroy();
    }

    this.chart = new Chart('myChart', {
      type: 'doughnut',   // 🔥 donut chart
      data: {
        labels: ['Income', 'Expense'],
        datasets: [{
          data: [income, expense],
          backgroundColor: [
            '#22c55e',
            '#ef4444'
          ],
          borderWidth: 2,
          borderColor: '#ffffff',
          hoverOffset: 10
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,

        cutout: '65%',   // 🔥 donut hole size

        plugins: {
          legend: {
            position: 'top',
            labels: {
              color: '#64748b',
              font: {
                size: 13,
                weight: 500
              },
              padding: 20
            }
          }
        }
      },

      // 🔥 CENTER TEXT PLUGIN
      plugins: [{
        id: 'centerText',
        beforeDraw: (chart: any) => {
          const { width } = chart;
          const { height } = chart;
          const ctx = chart.ctx;

          ctx.save();

          // main balance text
          ctx.font = 'bold 18px sans-serif';
          ctx.fillStyle = '#1e293b';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';

          ctx.fillText(`₹${balance}`, width / 2, height / 2);

          // small label below
          ctx.font = '12px sans-serif';
          ctx.fillStyle = '#64748b';

          ctx.fillText('Balance', width / 2, height / 2 + 20);

          ctx.restore();
        }
      }]
    });
  }
}