import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PostsService } from '../../core/services/posts.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-edit-post',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit.component.html',
  styleUrl: './edit.component.css'
})
export class EditPostComponent implements OnInit {
  postForm!: FormGroup;
  categories: any[] = [];
  tags: any[] = [];
  postId!: number;
  isLoading = true;
  isSubmitting = false;
  loadError: string | null = null;
  titleLength = 0;
  contentLength = 0;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private postsService: PostsService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.initializeForm();
    this.postId = Number(this.route.snapshot.paramMap.get('id'));

    if (!this.postId) {
      this.loadError = 'Invalid post ID';
      this.isLoading = false;
      return;
    }

    this.loadCategories();
    this.loadTags();
    this.loadPost(this.postId);
  }

  initializeForm(): void {
    this.postForm = this.fb.group({
      title: ['', [Validators.required, Validators.maxLength(200)]],
      content: ['', Validators.required],
      categoryId: [null, Validators.required],
      tagIds: [[]],
      status: [1]
    });
  }

  loadCategories(): void {
    this.postsService.getCategories().subscribe({
      next: (res) => {
        this.categories = res.data;
      },
      error: (err) => {
        this.toastr.error('Error loading categories:', err)
      }
    });
  }

  loadTags(): void {
    this.postsService.getTags().subscribe({
      next: (res) => {
        this.tags = res.data;
      },
      error: (err) => {
        
        this.toastr.error('Error loading tags:', err)
      }
    });
  }

  loadPost(id: number): void {
    this.isLoading = true;
    this.loadError = null;

    this.postsService.getPostById(id).subscribe({
      next: (res) => {
        const post: any = res.data;
        this.postForm.patchValue({
          title: post.title,
          content: post.content,
          categoryId: post.categoryId,
          status: post.status,
          tagIds: post.tagIds || []
        });
        
        // Initialize character counters
        this.titleLength = post.title?.length || 0;
        this.contentLength = post.content?.length || 0;
        
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading post:', err);
        this.loadError = 'Failed to load post. The post may not exist or you may not have permission to edit it.';
        this.isLoading = false;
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

    this.postsService.updatatePost(this.postId, formValue).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.toastr.success('Post updated successfully!')
        this.router.navigate(['/dashboard/posts']);
      },
      error: (err) => {
        this.isSubmitting = false;
        this.toastr.error('Failed to update post. Please try again.')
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