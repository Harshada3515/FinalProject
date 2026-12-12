import { Component, OnInit } from '@angular/core';
import { IProduct, ProductService } from '../../../services/product.service';
import { CommonModule, CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-productlist',
  standalone: true,
  imports: [CommonModule,CurrencyPipe],
  templateUrl: './productlist.component.html',
  styleUrl: './productlist.component.css',
})
export class ProductlistComponent implements OnInit {
  productList: IProduct[] = [];

  constructor(private ps: ProductService) {}
  ngOnInit(): void {
    this.loadProducts();
  }



  loadProducts() {
    this.ps.getAll().subscribe((res: IProduct[]) => (this.productList = res));
  }
}
