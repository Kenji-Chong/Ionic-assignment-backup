import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Database } from '../database';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false,
})
export class LoginPage implements OnInit {


  constructor(private router : Router,private database : Database) { 
    this.user = database.User;
  }

  user : any ;

  Email :string = '';
  Password:string = '';
  submitted : boolean = false;
  errorMessage : string = '';

  forgotpassword(){
    this.router.navigate(['/forgotpassword']);
  }
  
  Login(){
      this.errorMessage= ''
      this.submitted = true
  if(this.Email.trim() === '' || this.Password.trim() === ''){
  return;
  }

  if(this.user.Email === this.Email.trim() && this.user.Password === this.Password){
    this.router.navigate(['/tabs']);
    this.submitted = false
  }
  else {
    console.log(this.Email,this.Password)
    this.errorMessage = "Invalid email or password";
    this.submitted = false
  }
  }


  ngOnInit() {
  }

}
