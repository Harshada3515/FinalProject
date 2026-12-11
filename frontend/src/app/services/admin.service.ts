import { Injectable } from '@angular/core';
import { API_URL } from './api.config';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface IAdmin {
  id?: number;
  email: string;
  password?: string; // matches backend column
  createdAt?: string;
}

export interface ILogin{
  email:string;
  password:string;
}

@Injectable({
  providedIn: 'root'
})
export class AdminService {
private baseUrl = `${API_URL}/admins`;

  constructor(private http: HttpClient) {}

  // register(admin: IAdmin): Observable<IAdmin> {
  //   return this.http.post<IAdmin>(`${this.baseUrl}/register`, admin);
  // }

  login(loginObj:ILogin): Observable<IAdmin> {
    return this.http.post<IAdmin>(`${this.baseUrl}/login`, loginObj);
  }
}
