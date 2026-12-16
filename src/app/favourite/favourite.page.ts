import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Database } from '../database';
import { Router } from '@angular/router';

@Component({
  selector: 'app-favourite',
  templateUrl: './favourite.page.html',
  styleUrls: ['./favourite.page.scss'],
  standalone: false,
})
export class FavouritePage implements OnInit {


  constructor(private database: Database, private cdr: ChangeDetectorRef, private router: Router) { }
  favlist: any = [];

  ionViewWillEnter() {
    this.database.addFav()
    this.favlist = this.database.FavList;
    console.log(this.favlist);
    this.cdr.detectChanges();
  }


  SelectProduct(id: number) {
    this.router.navigate(['/product-details', { ProductId: id }]);
  }

  removeFavourite(fav: any) {

  this.database.toogleFav(fav.ProductId);

  this.database.addFav();

  this.favlist = this.database.FavList;

  this.cdr.detectChanges();

}


  ngOnInit() {
  }
}
