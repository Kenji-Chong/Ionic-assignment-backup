import { Component, OnInit } from '@angular/core';
import { Database } from '../database';
import { Router } from '@angular/router';

@Component({
  selector: 'app-homepage',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit {

  
  ProductList: any = [];
  filteredProductList: any = [];
  Sumvalue: number;
  // Search
  searchText: string = '';
  // Category
  selectedCategory: string = 'All';

  categories: string[] = [
    'All',
    'Asian',
    'Western',
    'Drinks',
    'Desserts'
  ];

  constructor(
    private database: Database,
    private router: Router
  ) {
    this.ProductList = this.database.ProductList;
    this.filteredProductList = this.ProductList;
    this.Sumvalue = database.totalcartamount();
  }


  // Search and category filter
  filterProducts() {
    this.filteredProductList = this.ProductList.filter((pair: any) => {
      // Check food name
      var matchName = pair.ProductName.toLowerCase().includes(this.searchText.toLowerCase());
      // Check category
      var matchCategory = this.selectedCategory === 'All' || pair.category === this.selectedCategory; return matchName && matchCategory;
    });
  }
  // Select category
  selectCategory(category: string) {
    this.selectedCategory = category;
    this.filterProducts();
  }


  // Clear search
  clearSearch() {
    this.searchText = '';
    this.filterProducts();
  }


  // Favourite button
  toggleFavourite(item: any, event: Event) {
    // Stop opening Product Details
    event.stopPropagation();
    // Change favourite status
    this.database.toogleFav(item.id);
    // Update favourite list
    this.database.addFav();
  }


  // Go to cart
  linktocart() {
    this.router.navigate(['/cartpage']);

  }

  gotoprofile(){
    this.router.navigate(["/tabs/profile"]);
  }

  // Add food to cart
  addtocart(item: any) {

    this.database.Addtocart(
      Math.floor(10000 + Math.random() * 90000),
      item.id,
      item.ProductName,
      item.productPrice,
      item.productImage,
      1,
      item.BackgroundColor
    );

    this.Sumvalue = this.database.totalcartamount();

  }


  // Open Product Details
  SelectProduct(id: number) {

    this.router.navigate([
      '/product-details',
      { ProductId: id }
    ]);

  }


  ngOnInit() {
    // Load favourite list
    this.database.addFav();

  }

}

