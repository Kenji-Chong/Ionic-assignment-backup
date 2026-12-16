import { Component, OnInit } from '@angular/core';
import { Database } from '../database';
import { Router } from '@angular/router';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.page.html',
  styleUrls: ['./payment.page.scss'],
  standalone: false,
})
export class PaymentPage implements OnInit {

  constructor(private database : Database,private router : Router) {
    this.subtotal = this.database.totalcartamount();
    this.cartlist = this.database.cartlist;
   }
subtotal : number = 0;
PaymentMethod : string = '';
cartlist : any = [];
showPaymentError: boolean = false;

SelectPayment(method : string) {
  this.PaymentMethod = method;
}


ConfirmPayment() {

  if (this.PaymentMethod == '') {
    this.showPaymentError = true;
    return;
  }
    this.showPaymentError = false;

    const transactionId = Math.floor(10000 + Math.random() *90000);

    const TransactionDate = new Date();

    const subtotal = this.subtotal;

  this.cartlist.forEach((item : any) => {
  this.database.transactionHis(
    transactionId,
    { productid: item.ProductId,
      ProductName: item.ProductName,
      productPrice: item.productPrice,
      productImage: item.productImage,
      ProductQuantity: item.ProductQuantity,
      BackgroundColor: item.BackgroundColor,
      PaymentMethod: this.PaymentMethod,
      TransactionDate: TransactionDate,
    subtotal : subtotal}
   );
  });
  this.PaymentMethod = ''
  this.database.cartlist = [];
  this.router.navigate(['/tabs/transaction']);

}

  ngOnInit() {
  }
}



//ionic g page
//ionic g service 