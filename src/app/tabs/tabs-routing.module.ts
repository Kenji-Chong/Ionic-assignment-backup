import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TabsPage } from './tabs.page';

const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children : [
      {
        path: 'home',
        loadChildren: () => import('../home/home.module').then( m => m.HomePageModule)
      },{
        path: 'cart-page',
        loadChildren: () => import('../cart-page/cart-page.module').then( m => m.CartPagePageModule)
      },{    path: 'favourite',
    loadChildren: () => import('../favourite/favourite.module').then( m => m.FavouritePageModule)},
    {    path: 'profile',
    loadChildren: () => import('../profile/profile.module').then( m => m.ProfilePageModule)},
    {
          path: 'transaction',
    loadChildren: () => import('../transaction/transaction.module').then( m => m.TransactionPageModule)
    },
        {
          path:'',
          redirectTo:"home",
          pathMatch:"full"
        }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TabsPageRoutingModule {}
