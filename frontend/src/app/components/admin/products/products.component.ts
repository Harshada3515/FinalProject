import { Component, OnInit } from '@angular/core';
import { IProduct, IProductDTO, ProductService } from '../../../services/product.service';
import { CategoryService, ICategory } from '../../../services/category.service';
import { CompanyService, ICompany } from '../../../services/company.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
})
export class ProductsComponent implements OnInit {
  newProduct: IProductDTO = {
    name: '',
    price: 0,
    stock: 0,
    categoryId: 0,
    companyId: 0,
    imageurls: [],
    specifications: [],
  };
  productList: IProduct[] = [];
  categories: ICategory[] = [];
  companies: ICompany[] = [];

  isEdit: boolean = false;
  imagePreview!: string;
  error: string = '';
  success: string = '';

  constructor(
    private ps: ProductService,
    private cateService: CategoryService,
    private comService: CompanyService,
  ) {}
  ngOnInit(): void {
    this.loadCategories();
    this.loadCompanies();
    this.loadProducts();
  }

  loadCategories() {
    this.cateService
      .getAll()
      .subscribe((res: ICategory[]) => (this.categories = res));
  }

  loadCompanies() {
    this.comService
      .getAll()
      .subscribe((res: ICompany[]) => (this.companies = res));
  }

  loadProducts() {
    this.ps.getAll().subscribe((res: IProduct[]) => (this.productList = res));
  }

  onImageSelect(event: any) {
    const files = event.target.files;

    if (!files.length) return;

    Array.from(files).forEach((file: any) => {
      const reader = new FileReader();
      reader.onload = () => {
        this.newProduct.imageurls.push(reader.result as string);

        if (!this.imagePreview) {
          this.imagePreview = reader.result as string;
        }
      };
      reader.readAsDataURL(file);
    });
  }

  addSpecification() {
    this.newProduct.specifications.push({ name: '', value: '' });
  }

  removeSpecification(index: number) {
    this.newProduct.specifications.splice(index, 1);
  }

  saveProduct() {
    this.ps.save(this.newProduct).subscribe({
      next: () => {
        this.success = 'Product Saved Successfully...!';
        this.loadProducts();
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

  editProduct(product: IProduct) {
    this.isEdit = true;
    this.newProduct.name = product.name;
    this.newProduct.categoryId = product.category.id!;
    this.newProduct.companyId = product.company.id!;
    this.newProduct.price = product.price;
    this.newProduct.stock = product.stock;
    this.imagePreview = product.images[0].imageUrl;
    this.newProduct.imageurls = product.images.map((img) => img.imageUrl);
    this.newProduct.specifications = product.specifications;
    this.newProduct.id = product.id;
  }

  update() {
    if (!this.newProduct.id) return;

    this.ps.update(this.newProduct.id, this.newProduct).subscribe({
      next: () => {
        this.isEdit = false;
        this.success = 'Product updated Successfully...!';
        this.loadProducts();
        setTimeout(() => {
          this.success = '';
        }, 3000);
      },
      error: (err) => {
        this.isEdit = false;
        this.error = err.error || err.message || 'Error occured';
        console.error(err);
        console.log(err.error.error || err.message);
        setTimeout(() => {
          this.error = '';
        }, 3000);
      },
    });
  }

  deleteProduct(id:number){
     if (!id) return;
     
         Swal.fire({
           title: 'Are you sure?',
           text: 'Do you want to delete this Record?',
           icon: 'warning',
           showCancelButton: true,
           confirmButtonText: 'Yes, delete',
           confirmButtonColor: '#dc3545',
         }).then((res) => {
           if (res.isConfirmed) {
             this.ps.delete(id).subscribe({
               next: () => {
                 this.success = 'Product deleted successfully!';
                 this.loadProducts();
               },
               error: () => (this.error = 'Failed to delete Product.'),
             });
           }
         });
  }

  reset(){
    this.newProduct = {
      name: '',
      price: 0,
      stock: 0,
      categoryId: 0,
      companyId: 0,
      imageurls: [],
      specifications: [],
    };
    this.imagePreview ='';
  }
}
