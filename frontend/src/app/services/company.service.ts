import { Injectable } from '@angular/core';
import { API_URL } from './api.config';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ICompany {
  id?: number;
  name: string;
  imageUrl:string;
}

@Injectable({
  providedIn: 'root',
})
export class CompanyService {
  private baseUrl = `${API_URL}/companies`;
  constructor(private http: HttpClient) {}

  save(companyObj: ICompany): Observable<ICompany> {
    return this.http.post<ICompany>(this.baseUrl, companyObj);
  }

  update(id: number, companyObj: ICompany): Observable<ICompany> {
    //  return this.http.put<ICompany>(this.baseUrl+"/"+id,companyObj);
    return this.http.put<ICompany>(`${this.baseUrl}/${id}`, companyObj);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  getAll(): Observable<ICompany[]> {
    return this.http.get<ICompany[]>(this.baseUrl);
  }

  getById(id: number): Observable<ICompany>{
    return this.http.get<ICompany>(this.baseUrl+"/"+id);
  }
}
