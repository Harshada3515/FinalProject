import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IProduct, ProductService } from '../../../services/product.service';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css',
})
export class ProductDetailsComponent implements OnInit {
  product!: IProduct;
  selectedImages: String | null = null;
  constructor(
    private route: ActivatedRoute,
    private ps: ProductService,
  ) {}

  ngOnInit(): void {
    var id = this.route.snapshot.paramMap.get('id');
    console.log(id);

    if (id) this.loadProduct(+id);
  }

  loadProduct(id: number) {
    this.ps.getById(id).subscribe((res: IProduct) => {
      this.product = res;
      console.log(res);
    });
  }
  getProductImage(): string {
    return this.product?.images?.[0].imageUrl;
  }

  selectImage(img: string) {
    this.selectedImages = img;
  }
}
