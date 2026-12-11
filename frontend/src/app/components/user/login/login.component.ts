import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CustomerService } from '../../../services/customer.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule,RouterLink,CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  loginObj:any={
    email:'',
    password:''
  }
  error:string='';

  constructor(private router:Router,private service:CustomerService){
  }

  login(){
      this.service
        .login(this.loginObj.email, this.loginObj.password)
        .subscribe({
          next: (res) => {
            localStorage.setItem('user', JSON.stringify(res));
            this.router.navigateByUrl('customer/home');
          },
          error: (err) => {
            this.error = err.error || err.message || 'Error occured';
            console.error(err);
            console.log(err.error.error || err.message);
            setTimeout(() => {
              this.error = '';
            }, 3000);
          },
        });
  }


}
