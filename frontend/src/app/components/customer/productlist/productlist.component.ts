import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IProduct, ProductService } from '../../../services/product.service';
import { CompanyService, ICompany } from '../../../services/company.service';
import { CategoryService, ICategory } from '../../../services/category.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-productlist',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, FormsModule,RouterLink],
  templateUrl: './productlist.component.html',
  styleUrl: './productlist.component.css',
})
export class ProductlistComponent implements OnInit {
  productList: IProduct[] = [];
  filteredList: IProduct[] = [];
  companyList: ICompany[] = [];
  categoryList: ICategory[] = [];
  selectedCompanyIds: number[] = [];
  selectedCategoryIds: number[] = [];

  searchText: string = '';
  sortOrder: string = '';

  constructor(
    private ps: ProductService,
    private compService: CompanyService,
    private catService: CategoryService,
  ) {}

  ngOnInit(): void {
    this.loadProducts();
    this.loadCompanies();
    this.loadCategories();
  }

  loadProducts(): void {
    this.ps.getAll().subscribe((res: IProduct[]) => {
      this.productList = res;
      this.applyFilters();
    });
  }

  loadCompanies(): void {
    this.compService.getAll().subscribe((res: ICompany[]) => {
      this.companyList = res;
    });
  }

  loadCategories(): void {
    this.catService.getAll().subscribe((res: ICategory[]) => {
      this.categoryList = res;
    });
  }

  toggleCompany(id: number): void {
    if (this.selectedCompanyIds.includes(id)) {
      this.selectedCompanyIds = this.selectedCompanyIds.filter((x) => x !== id);
    } else {
      this.selectedCompanyIds.push(id);
    }

    this.applyFilters();
  }

  toggleCategory(id: number): void {
    if (this.selectedCategoryIds.includes(id)) {
      this.selectedCategoryIds = this.selectedCategoryIds.filter(
        (x) => x !== id,
      );
    } else {
      this.selectedCategoryIds.push(id);
    }

    this.applyFilters();
  }

  applyFilters(): void {
    let result = [...this.productList];

    if (this.selectedCompanyIds.length > 0) {
      result = result.filter((p) =>
        this.selectedCompanyIds.includes(p.company.id!),
      );
    }

    if (this.selectedCategoryIds.length > 0) {
      result = result.filter((p) =>
        this.selectedCategoryIds.includes(p.category.id!),
      );
    }

    if (this.searchText.trim()) {
      const search = this.searchText.toLowerCase();

      result = result.filter((p) => p.name.toLowerCase().includes(search));
    }

    if (this.sortOrder === 'low') {
      result.sort((a, b) => a.price - b.price);
    } else if (this.sortOrder === 'high') {
      result.sort((a, b) => b.price - a.price);
    } else if (this.sortOrder === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    this.filteredList = result;
  }

  clearFilters(): void {
    this.selectedCompanyIds = [];
    this.selectedCategoryIds = [];
    this.searchText = '';
    this.sortOrder = '';
    this.applyFilters();
  }
}
