import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Database } from '../database';

@Component({
  selector: 'app-transaction',
  templateUrl: './transaction.page.html',
  styleUrls: ['./transaction.page.scss'],
  standalone: false,
})
export class TransactionPage implements OnInit {

  constructor(
    private database: Database,
    private changeDetector: ChangeDetectorRef
  ) { }

  orders: any[] = [];

  ngOnInit() {
  }

  ionViewWillEnter() {
    this.loadTransactions();
    this.changeDetector.detectChanges();
  }

  loadTransactions() {

    this.orders = [];

    this.database.transactionHistory.forEach(record => {

      let order = this.orders.find(
        x => x.TransactionId == record.TransactionId
      );

      if (!order) {

        order = {
          TransactionId: record.TransactionId,
          TransactionDate: record.Product.TransactionDate,
          PaymentMethod: record.Product.PaymentMethod,
          Products: [],
          Total: 0
        };

        this.orders.push(order);
      }
      order.Products.push(record.Product);

      order.Total += record.Product.productPrice *
                     record.Product.ProductQuantity;

    });
    // Show newest orders first
    this.orders.sort((a, b) => {
      return new Date(b.TransactionDate).getTime() -
             new Date(a.TransactionDate).getTime();
    });
    // Refresh the page immediately
    this.changeDetector.detectChanges();
  }
}
