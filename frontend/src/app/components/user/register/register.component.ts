import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Customer, CustomerService } from '../../../services/customer.service';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  customerObj: Customer = {
    name: '',
    email: '',
    contact: 0,
    city: '',
    address: '',
    password: '',
  };
  error: string = '';
  success: string = '';

  constructor(private service: CustomerService) {}

  // constructor(private http: HttpClient) {}

  register() {
    this.service.register(this.customerObj).subscribe({
      next: () => {
        this.success = 'Registered Successfully...!';
        setTimeout(() => {
          this.success = '';
        }, 3000);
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
