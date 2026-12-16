// import { Component, OnInit } from '@angular/core';
// import { Database } from '../database';
// import { Router } from '@angular/router';

// @Component({
//   selector: 'app-profile',
//   templateUrl: './profile.page.html',
//   styleUrls: ['./profile.page.scss'],
//   standalone: false,
// })
// export class ProfilePage implements OnInit {

//   constructor(private database: Database,private router : Router) {
//     this.Profile = database.User;
//   }

//   Profile: any = [];

//   isModalOpen: boolean = false;

//   SaveProfile() {

//     // Save changes
//     this.isModalOpen = false;

//     console.log(this.Profile);
//     console.log(this.database.User);
//   }

//   tosettings() {
//     this.router.navigate(['/settings']);
//   }

//   ngOnInit() {
//   }

// }


import { Component, OnInit } from '@angular/core';
import { Database } from '../database';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: false,
})
export class ProfilePage implements OnInit {

  constructor(
    private database: Database,
    private router: Router
  ) {
    this.Profile = this.database.User;
  }

  Profile: any = {};

  editProfile: any = {};

  isModalOpen: boolean = false;

  // Open Edit Profile
  OpenEditProfile() {

    // Copy current profile information
    this.editProfile = { ...this.Profile };

    this.isModalOpen = true;

  }

  // Save Profile
  SaveProfile() {

    // Update database information
    this.database.User.Username = this.editProfile.Username;
    this.database.User.Email = this.editProfile.Email;
    this.database.User.Phonenumber = Number(this.editProfile.Phonenumber);
    this.database.User.address = this.editProfile.address;

    // Refresh profile information
    this.Profile = this.database.User;

    // Close popup
    this.isModalOpen = false;

    console.log(this.database.User);

  }

  tosettings() {
    this.router.navigate(['/settings']);
  }

  ngOnInit() {
  }

}
