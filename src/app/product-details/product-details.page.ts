import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular/nav-controller';
import { Database } from '../database';
import { ActivatedRoute , ParamMap, Router } from '@angular/router';
import { __param } from 'tslib';
import { register } from 'swiper/element/bundle';

register();
@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.page.html',
  styleUrls: ['./product-details.page.scss'],
  standalone: false,
})
export class ProductDetailsPage implements OnInit {
  
  constructor(private NavCtrl : NavController,private database : Database,private activerouter : ActivatedRoute) {
    this.selectproduct = this.database
    this.activerouter.paramMap.subscribe((params : ParamMap)=> {
    var id = params.get("ProductId")

    this.product = this.database.GetProductById(Number(id));
  })
}


  product : any ;
  selectproduct : any ;
  qty : number =1;
  minus(){
    if(this.qty == 1){
      return;
    }
    this.qty --;
  }

  plus(){
    if(this.qty == 10){
      return;
    }
    this.qty++;
  }

  isloved = false;
  toggleFavourite(id: any) {

    // Change favourite status
    this.database.toogleFav(id);

    // Update favourite list
    this.database.addFav();
  }

  backbtn(){
    this.NavCtrl.back();
  }

    addtocart(item : any){
    console.log(item)
    this.database.Addtocart(
      // this.database.cartlist.length+1,
      Math.floor(10000 + Math.random() *90000),
      item.id,
      item.ProductName,
      item.productPrice,
      item.productImage,
      this.qty,
      item.BackgroundColor
    );
    this.NavCtrl.back()
  }

  ngOnInit() {
  }

}
