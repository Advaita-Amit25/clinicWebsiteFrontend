import { Component, OnInit } from '@angular/core';
import { BlogService } from 'src/app/services/blog.service';

@Component({
  selector: 'app-view-blogs',
  templateUrl: './view-blogs.component.html',
  styleUrls: ['./view-blogs.component.css']
})
export class ViewBlogsComponent implements OnInit {
  blogs: any[] = [];
  page: number = 0;
  size: number = 5;
  totalPages: number = 0;

  constructor(private blogService: BlogService) {}

  ngOnInit(): void {
    this.loadBlogs();
  }

  loadBlogs(): void {
    this.blogService.getBlogs(this.page, this.size).subscribe(response => {
      this.blogs = response.content;
      this.totalPages = response.totalPages;
    });
  }

  nextPage(): void {
    if (this.page < this.totalPages - 1) {
      this.page++;
      this.loadBlogs();
    }
  }

  prevPage(): void {
    if (this.page > 0) {
      this.page--;
      this.loadBlogs();
    }
  }

  getImageUrl(imagePath: string): string {
    return `http://localhost:8098/api/blogs/images/${imagePath}`;
  }
}