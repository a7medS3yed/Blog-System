import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { PostsService } from '../../../core/services/posts.service';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-add-post',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-post.component.html',
  styleUrl: './add-post.component.css'
})
export class AddPostComponent implements OnInit {
  postForm!: FormGroup;
  categories: any[] = [];
  tags: any[] = [];
  isSubmitting = false;
  titleLength = 0;
  contentLength = 0;

  constructor(
    private fb: FormBuilder,
    private postsService: PostsService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.initializeForm();
    this.loadCategories();
    this.loadTags();
  }

  initializeForm(): void {
    this.postForm = this.fb.group({
      title: ['', [Validators.required, Validators.maxLength(200)]],
      content: ['', Validators.required],
      categoryId: [null, Validators.required],
      tagIds: [[]],
      status: [1] // Published by default
    });
  }

  loadCategories(): void {
    this.postsService.getCategories().subscribe({
      next: (res) => {
        this.categories = res.data;
      },
      error: (err) => {
        console.error('Error loading categories:', err);
        alert('Failed to load categories. Please refresh the page.');
      }
    });
  }

  loadTags(): void {
    this.postsService.getTags().subscribe({
      next: (res) => {
        this.tags = res.data;
      },
      error: (err) => {
        console.error('Error loading tags:', err);
      }
    });
  }

  onTitleChange(): void {
    this.titleLength = this.postForm.get('title')?.value?.length || 0;
  }

  onContentChange(): void {
    this.contentLength = this.postForm.get('content')?.value?.length || 0;
  }

  onSubmit(): void {
    if (this.postForm.invalid) {
      // Mark all fields as touched to show validation errors
      Object.keys(this.postForm.controls).forEach(key => {
        this.postForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.isSubmitting = true;
    const formValue = this.postForm.value;

    this.postsService.createPost(formValue).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.toastr.success('Post created successfully!');
        this.router.navigate(['/dashboard/posts']);
      },
      error: (err) => {
        this.isSubmitting = false;
        console.error('Error creating post:', err);
        this.toastr.error('Failed to create post. Please try again.');
      }
    });
  }

  onCancel(): void {
    if (this.postForm.dirty) {
      const confirmLeave = confirm('You have unsaved changes. Are you sure you want to leave?');
      if (!confirmLeave) return;
    }
    this.router.navigate(['/dashboard/posts']);
  }
}