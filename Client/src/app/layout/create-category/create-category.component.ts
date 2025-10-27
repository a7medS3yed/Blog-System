import { PostsService } from './../../core/services/posts.service';
import { Post } from './../../core/interfaces/profile';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-create-category',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './create-category.component.html',
  styleUrl: './create-category.component.css'
})
export class CreateCategoryComponent {


  categoryForm !: FormGroup;
  isSubmitting = false;

  constructor(
    private fb: FormBuilder,
    private postsService: PostsService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.initializeForm();
  }
  initializeForm(): void {
    this.categoryForm = this.fb.group({
      name: ['', Validators.required],
      
    });
  }
  onSubmit(): void {
    if (this.categoryForm.invalid) {
      return;
    }
    this.isSubmitting = true;
    this.postsService.addCategory(this.categoryForm.value).subscribe({
      next: (res) => {
        this.isSubmitting = false;
        this.toastr.success('Category created successfully!')
        this.router.navigate(['/dashboard/manageCategories']);
      },
      error: (err) => {
        this.isSubmitting = false;
        this.toastr.error('Failed to create category. Please try again.');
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
