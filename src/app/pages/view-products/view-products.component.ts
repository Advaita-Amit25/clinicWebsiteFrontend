import { Component, OnInit } from '@angular/core';
import { ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-view-products',
  templateUrl: './view-products.component.html',
  styleUrls: ['./view-products.component.css']
})
export class ViewProductsComponent implements OnInit {
  products: { 
    name: string;
    shortDescription: string;
    detailDescription: string;
    imagePath: string;
    price: number;
  }[] = [];
  page: number = 0;
  size: number = 6; // 6 products per page
  totalPages: number = 0;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getProducts(this.page, this.size).subscribe(response => {
      this.products = response.content;
      this.totalPages = response.totalPages;
    });
  }

  nextPage(): void {
    if (this.page < this.totalPages - 1) {
      this.page++;
      this.loadProducts();
    }
  }

  prevPage(): void {
    if (this.page > 0) {
      this.page--;
      this.loadProducts();
    }
  }

  getWhatsAppLink(product: { name: string; price: number }): string {
    const phoneNumber = "917651952830"; // Replace with your WhatsApp number
    const message = encodeURIComponent(`Hello, I'm interested in buying "${product.name}" priced at ₹${product.price}.`);
    return `https://wa.me/${phoneNumber}?text=${message}`;
  }

  getImageUrl(imagePath: string): string {
    return 'http://localhost:8098/api/products/images/' + imagePath;
  }
}
