import { Injectable } from '@angular/core';
import { ICategory } from './category.service';
import { ICompany } from './company.service';
import { API_URL } from './api.config';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ISpecification{
  name:string;
  value:string;
}

export interface IProductDTO {
  id?:number;
  name: string;
  price: number;
  stock: number;
  available?: boolean;
  categoryId: number;
  companyId: number;
  imageurls: string[];
  specifications:ISpecification[];
}

export interface IProductImages {
  id?: number;
  imageUrl: string;
  isPrimary:boolean;
}

export interface IProduct {
  id: number;
  name: string;
  price: number;
  stock: number;
  available?: boolean;
  category: ICategory;
  company: ICompany;
  images: IProductImages[];
  specifications:ISpecification[];
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private baseUrl= `${API_URL}/products`;
  constructor(private http:HttpClient) { }

  save(product:IProductDTO):Observable<IProduct>{
    return this.http.post<IProduct>(this.baseUrl,product);
  }

  update(id:number,product:IProductDTO):Observable<IProduct>{
    return this.http.put<IProduct>(`${this.baseUrl}/${id}`,product);
  }

  delete(id:number):Observable<any>{
    return this.http.delete<any>(`${this.baseUrl}/${id}`);
  }

  getAll():Observable<IProduct[]>{
    return this.http.get<IProduct[]>(this.baseUrl);
  }

  getById(id:number):Observable<IProduct>{
    return this.http.get<IProduct>(`${this.baseUrl}/${id}`);
  }
}
