import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.page.html',
  styleUrls: ['./tabs.page.scss'],
  standalone: false,
})
export class TabsPage implements OnInit {

    selected ="homepage";

  constructor(private route : Router) { }

  tocartpage(){
    this.route.navigate(['cart-page']);
  }

  ngOnInit() {
  }

}
