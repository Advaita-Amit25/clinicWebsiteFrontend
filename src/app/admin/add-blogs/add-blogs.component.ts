import { Component } from '@angular/core';
import Swal from 'sweetalert2';
import { MatSnackBar } from '@angular/material/snack-bar';
import { BlogService } from 'src/app/services/blog.service';

@Component({
  selector: 'app-add-blog',
  templateUrl: './add-blogs.component.html',
  styleUrls: ['./add-blogs.component.css']
})
export class AddBlogsComponent {
  blog = { title: '', shortDescription: '', content: '' };
  selectedFile!: File;

  constructor(private blogService: BlogService, private snackBar: MatSnackBar) {}

  // Handle File Selection
  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  // Submit Form
  onSubmit() {
    if (!this.selectedFile) {
      this.snackBar.open('Please select an image', 'Close', { duration: 3000, panelClass: ['bg-red-500', 'text-white'] });
      return;
    }

    this.blogService.createBlog(this.blog, this.selectedFile).subscribe(
      (response) => {
        Swal.fire('Success', 'Blog created successfully!', 'success');
        this.blog = { title: '', shortDescription: '', content: '' };
      },
      (error) => {
        this.snackBar.open('Error creating blog', 'Close', { duration: 3000, panelClass: ['bg-red-500', 'text-white'] });
      }
    );
  }
}
