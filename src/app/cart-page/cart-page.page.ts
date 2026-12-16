import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular/nav-controller';
import { Database } from '../database';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cartpage',
  templateUrl: './cart-page.page.html',
  styleUrls: ['./cart-page.page.scss'],
  standalone: false,
})
export class CartPagePage implements OnInit {

  constructor(private navcrtl : NavController,private database : Database,private router : Router) {
    this.Cartlist = this.database.cartlist;
    this.Sumvalue = database.totalcartamount();
    console.log('Cart List:', this.Cartlist);
   }
  Sumvalue : number = 0;
  Cartlist : any = [];
  Trashicon: string = "trash-outline";
  isHidden = true;
  counter = true;
  selectedPendingDeleteList : number[] = [];
  count = this.selectedPendingDeleteList.length;

  backbtn(){
    this.navcrtl.back();
  }
 qty : number = 1
  minus(){
    if(this.qty == 1){
      return;
    }
    this.qty --;
  }

  addqty(Cartid : number){
    this.database.CartlistaddQty(Cartid);
    this.Sumvalue = this.database.totalcartamount();
  }
  minusqty(Cartid : number){
    this.database.CartlistminusQty(Cartid);
    this.Sumvalue = this.database.totalcartamount();
  }
//isOpen ? 'close-circle-outline' : 'trash-outline'
  opendeletebtn(){
    if(this.Trashicon == "trash-outline"){
      this.Trashicon = "close-circle-outline"
      this.isHidden = false;
    }
    else if (this.Trashicon == "close-circle-outline"){      
      this.Trashicon = "trash-outline"
      this.isHidden = true;
    }

    if (this.Trashicon == "remove-circle-outline"){
      this.database.removeCardById(this.selectedPendingDeleteList);
      this.selectedPendingDeleteList = [];
      this.Sumvalue = this.database.totalcartamount();
      this.Cartlist = this.database.cartlist;
      this.count = this.selectedPendingDeleteList.length;
      this.Trashicon = "trash-outline";
      this.isHidden = true;
      this.counter = true;
    }

  }

  OnCheck(event : any ,cartId : number){
    
    var checked = this.selectedPendingDeleteList.find(x => x == cartId)
    if(checked){
      this.selectedPendingDeleteList = this.selectedPendingDeleteList.filter(x => x !== cartId);
      this.count--;
    }
    else{
    this.selectedPendingDeleteList.push(cartId);
    this.Trashicon = "remove-circle-outline";
    this.counter=false
    this.count ++;
    }

    if (this.selectedPendingDeleteList.length == 0){
      this.Trashicon = "close-circle-outline"
      this.counter =true
    }

    console.log(this.selectedPendingDeleteList);
  }

  toPayment(){
    if (this.Sumvalue == 0 ){
      console.log("w")
      return;
    }
    this.router.navigate(['/payment']);
  }

  ngOnInit() {
  }

}
