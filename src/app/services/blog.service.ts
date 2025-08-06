import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BlogService {
  private baseUrl = 'http://localhost:8098/api/blogs';

  constructor(private http: HttpClient) {}

  // Create Blog API Call
  createBlog(blog: any, file: File): Observable<any> {
    const formData = new FormData();
    formData.append('blog', JSON.stringify(blog));
    formData.append('file', file);

    return this.http.post(`${this.baseUrl}/create`, formData);
  }

  getBlogs(page: number = 0, size: number = 5, sortBy: string = 'createdAt', direction: string = 'desc'): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/paged?page=${page}&size=${size}&sortBy=${sortBy}&direction=${direction}`);
  }
}

