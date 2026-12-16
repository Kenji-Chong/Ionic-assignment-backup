// import { Component, OnInit } from '@angular/core';

// @Component({
//   selector: 'app-settings',
//   templateUrl: './settings.page.html',
//   styleUrls: ['./settings.page.scss'],
//   standalone: false,
// })
// export class SettingsPage implements OnInit {

//   constructor() { }

//   ngOnInit() {
//   }

// }

// import { Component, OnInit } from '@angular/core';
// import { Router } from '@angular/router';
// import { NavController } from '@ionic/angular/nav-controller';

// @Component({
//   selector: 'app-settings',
//   templateUrl: './settings.page.html',
//   styleUrls: ['./settings.page.scss'],
//   standalone: false,
// })
// export class SettingsPage implements OnInit {

//   isDarkMode: boolean = false;

//   constructor(private router :Router,private navctrl : NavController) {}

//   Logout(){
//     console.log("hi")
//     this.router.navigate(["/login"]);
//   }

//   backbtn(){
//     this.navctrl.back()
//   }

//   ngOnInit() {
//     const savedTheme = localStorage.getItem('darkMode');

//     if (savedTheme == 'true') {
//       this.isDarkMode = true;
//     } else {
//       this.isDarkMode = false;
//     }

//     this.applyTheme();
//   }

//   changeTheme(value: boolean) {
//     this.isDarkMode = value;

//     localStorage.setItem('darkMode', String(value));

//     this.applyTheme();
//   }

//   applyTheme() {
//     if (this.isDarkMode == true) {
//       document.body.classList.add('dark');
//     } else {
//       document.body.classList.remove('dark');
//     }
//   }
// }

import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NavController, AlertController } from '@ionic/angular';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  standalone: false,
})
export class SettingsPage implements OnInit {

  isDarkMode: boolean = false;

  constructor(
    private router: Router,
    private navctrl: NavController,
    private alertController: AlertController
  ) {}

  Logout() {
    this.router.navigate(["/login"]);
  }

  backbtn() {
    this.navctrl.back();
  }

  // About Us popup
  async showAboutUs() {
    const alert = await this.alertController.create({
      header: 'About Us',
      message: 'Welcome to Foodie! We provide delicious food and convenient food delivery services.',
      buttons: ['OK']
    });

    await alert.present();
  }

  // Privacy Policy popup
  async showPrivacy() {
    const alert = await this.alertController.create({
      header: 'Privacy Policy',
      message: 'Your privacy is important to us. We respect your personal information and protect your data.',
      buttons: ['OK']
    });

    await alert.present();
  }

  // Language popup
  async showLanguage() {
    const alert = await this.alertController.create({
      header: 'Choose Language',
      inputs: [
        {
          label: 'English',
          type: 'radio',
          value: 'English',
          checked: true
        },
        {
          label: 'Malay',
          type: 'radio',
          value: 'Malay'
        },
        {
          label: 'Chinese',
          type: 'radio',
          value: 'Chinese'
        }
      ],
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Confirm',
          handler: (value) => {
            console.log('Selected language:', value);
          }
        }
      ]
    });

    await alert.present();
  }

  async confirmLogout() {

  const alert = await this.alertController.create({
    header: 'Logout',
    message: 'Are you sure you want to logout?',
    buttons: [
      {
        text: 'Cancel',
        role: 'cancel'
      },
      {
        text: 'Logout',
        handler: () => {
          this.router.navigate(['/login']);
        }
      }
    ]
  });

  await alert.present();
}

  ngOnInit() {
    const savedTheme = localStorage.getItem('darkMode');

    this.isDarkMode = savedTheme == 'true';

    this.applyTheme();
  }

  changeTheme(value: boolean) {
    this.isDarkMode = value;

    localStorage.setItem('darkMode', String(value));

    this.applyTheme();
  }

  applyTheme() {
    if (this.isDarkMode) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }
}