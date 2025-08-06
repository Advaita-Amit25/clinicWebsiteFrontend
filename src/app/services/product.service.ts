import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private baseUrl = 'http://localhost:8098/api/products'; 

  constructor(private http: HttpClient) {}

  createProduct(formData: FormData): Observable<any> {
    return this.http.post(`${this.baseUrl}/create`, formData);
  }

  getProducts(page: number = 0, size: number = 6, sortBy: string = 'name', direction: string = 'asc'): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/paged?page=${page}&size=${size}&sortBy=${sortBy}&direction=${direction}`);
  }
}
