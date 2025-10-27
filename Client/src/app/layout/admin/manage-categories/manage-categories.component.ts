import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { PostsService } from '../../../core/services/posts.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-manage-categories',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './manage-categories.component.html',
  styleUrl: './manage-categories.component.css'
})
export class ManageCategoriesComponent implements OnInit {
  categories: any[] = [];
  loading: boolean = false;
  error: string | null = null;

  constructor(
    private postsService: PostsService, 
    private router: Router,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.loading = true;
    this.error = null;

    this.postsService.getCategories().subscribe({
      next: (res) => {
        // Handle both response formats
        this.categories = res.data || res;
        console.log(this.categories);
        
        this.loading = false;
      },
      error: (error) => {
        // console.error('Error fetching categories:', error);
        this.error = 'Failed to load categories. Please try again later.';
        this.toastr.error(this.error);
        this.loading = false;
      }
    });
  }

  onAddCategory(): void {
    this.router.navigate(['/create-category']);
  }

  onEditCategory(id: number): void {
    this.router.navigate([`edit-category/${id}`]);
  }

  onDeleteCategory(id: number): void {
    const category = this.categories.find(c => c.id === id);
    const categoryName = category?.name || 'this category';
    
    const confirmMessage = `Are you sure you want to delete "${categoryName}"?\n\n⚠️ Warning: All posts in this category may be affected.`;
    
    
    if (confirm(confirmMessage)) {
      this.postsService.deleteCategory(id).subscribe({
        next: () => {
          // Show success message
          this.toastr.success(`✅ Category "${categoryName}" deleted successfully!`)
          this.loadCategories();
        },
        error: (err) => {
          this.toastr.error(`❌ Error deleting category: ${err.message || 'Unknown error'}`)
        }
      });
    }
  }
}