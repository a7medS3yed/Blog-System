import { Component } from '@angular/core';
import { PostsService } from '../../../core/services/posts.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-manage-tag',
  imports: [CommonModule],
  templateUrl: './manage-tag.component.html',
  styleUrl: './manage-tag.component.css'
})
export class ManageTagComponent {

  tags: any[] = [];
    loading: boolean = false;
    error: string | null = null;
  
    constructor(
      private postsService: PostsService, 
      private router: Router,
      private toastr: ToastrService
    ) { }
  
    ngOnInit(): void {
      this.loadTags();
    }
  
    loadTags(): void {
      this.loading = true;
      this.error = null;
  
      this.postsService.getTags().subscribe({
        next: (res) => {
          // Handle both response formats
          this.tags = res.data || res;
          
          
          this.loading = false;
        },
        error: (error) => {
          this.error = 'Failed to load categories. Please try again later.';
          this.toastr.error(error);
          this.loading = false;
        }
      });
    }
  
    onAddCategory(): void {
      this.router.navigate(['/create-tag']);
    }
  
    onEditCategory(id: number): void {
      this.router.navigate([`/dashboard/categories/edit/${id}`]);
    }
  
    onDeleteCategory(id: number): void {
      const category = this.tags.find(c => c.id === id);
      const categoryName = category?.name || 'this category';
      
      const confirmMessage = `Are you sure you want to delete "${categoryName}"?\n\n⚠️ Warning: All posts in this category may be affected.`;
      
      if (confirm(confirmMessage)) {
        this.postsService.deleteCategory(id).subscribe({
          next: () => {
            // Show success message
            this.toastr.success(`✅ Category "${categoryName}" deleted successfully!`)
            this.loadTags();
          },
          error: (err) => {
            this.toastr.error(`❌ Error deleting category: ${err.message || 'Unknown error'}`);
          }
        });
      }
    }

}
