import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PostsService } from '../../core/services/posts.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-edit-category',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit-category.component.html',
  styleUrl: './edit-category.component.css'
})

export class EditCategoryComponent {

  categoryForm !: FormGroup;
  isSubmitting = false;
  categoryId !: number
   isLoading = true;
   loadError: string | null = null;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private postsService: PostsService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.initializeForm();
    this.categoryId = Number(this.route.snapshot.paramMap.get('id'));

    if (!this.categoryId) {
      this.loadError = 'Invalid category ID';
      this.isLoading = false;
      return;
    }

    
  }
initializeForm() {
  this.categoryForm = this.fb.group({
    name:['', Validators.required]
  })
}

loadCategory(id:number) {
  this.isLoading = true;
    this.loadError = null;
    
}
  onSubmit(): void {
    if (this.categoryForm.invalid) {
      return;
    }
    this.isSubmitting = true;
    this.postsService.updateCategory(this.categoryId, this.categoryForm.value).subscribe({
      next: (res) => {
        this.isSubmitting = false;
        this.toastr.success('Category updated successfully!')
        this.router.navigate(['/dashboard/manageCategories']);
      },
      error: (err) => {
        this.isSubmitting = false;
      }
    });
  }

  onCancel(): void {
    if (this.categoryForm.dirty) {
      const confirmLeave = confirm('You have unsaved changes. Are you sure you want to leave?');
      if (!confirmLeave) return;
    }
    this.router.navigate(['/dashboard/manageCategories']);
  }
  
}

 


