import { Component } from '@angular/core';
import { AdminService, ILogin } from '../../../services/admin.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './admin-login.component.html',
  styleUrl: './admin-login.component.css',
})
export class AdminLoginComponent {
  loginObj: ILogin = { email: '', password: '' };
  error: string = '';
  isLoading:boolean=false;

  constructor(
    private router: Router,
    private service: AdminService,
  ) {}

  login() {
    this.isLoading=true;
    this.service.login(this.loginObj).subscribe({
      next: () => {
        this.isLoading=false;
        this.router.navigateByUrl('admin/dashboard');
      },
      error: (err) => {
        this.isLoading = false;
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
