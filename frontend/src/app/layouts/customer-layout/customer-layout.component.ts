import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { Customer } from '../../services/customer.service';

@Component({
  selector: 'app-customer-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './customer-layout.component.html',
  styleUrl: './customer-layout.component.css',
})
export class CustomerLayoutComponent implements OnInit {
  custObj!: Customer;

  constructor(private router:Router){ }

  ngOnInit(): void {
    const store = localStorage.getItem('user');
    this.custObj = store ? JSON.parse(store) : null;
  }

  logout(){
    localStorage.removeItem('user');
    this.router.navigate(['/login'])
  }
}
