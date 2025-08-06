import { Component } from '@angular/core';
import Swal from 'sweetalert2';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ProductService } from 'src/app/services/product.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-product',
  templateUrl: './add-product.component.html',
  styleUrls: ['./add-product.component.css']
})
export class AddProductComponent {
  product = {
    name: '',
    shortDescription: '',
    detailDescription: '',
    price: null
  };

  selectedFile: File | null = null;
  selectedFileError: boolean = false;

  constructor(
    private productService: ProductService,
    private snackBar: MatSnackBar
  ) {}

  onFileSelect(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
      this.selectedFileError = false;
    } else {
      this.selectedFileError = true;
    }
  }

  submitProduct() {
    if (!this.product.name || !this.product.price || !this.selectedFile) {
      this.snackBar.open('Please fill all required fields and select an image!', 'Close', {
        duration: 3000,
        panelClass: ['red-snackbar']
      });
      return;
    }

    const formData = new FormData();
    formData.append('product', JSON.stringify(this.product));
    formData.append('file', this.selectedFile as Blob);

    this.productService.createProduct(formData).subscribe(
      (response) => {
        Swal.fire({
          icon: 'success',
          title: 'Success!',
          text: 'Product added successfully',
          confirmButtonColor: '#3085d6',
        });
        this.product = { name: '', shortDescription: '', detailDescription: '', price: null };
        this.selectedFile = null;
      },
      (error) => {
        this.snackBar.open('Failed to add product. Try again!', 'Close', {
          duration: 3000,
          panelClass: ['red-snackbar']
        });
      }
    );
  }
}
