import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { PostsService } from '../../core/services/posts.service';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-create-tag',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './create-tag.component.html',
  styleUrl: './create-tag.component.css'
})
export class CreateTagComponent {

   tagForm !: FormGroup;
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
    this.tagForm = this.fb.group({
      name: ['', Validators.required],
      
    });
  }
  onSubmit(): void {
    if (this.tagForm.invalid) {
      return;
    }
    this.isSubmitting = true;
    this.postsService.addTag(this.tagForm.value).subscribe({
      next: (res) => {
        this.isSubmitting = false;
        this.toastr.success('Tag created successfully!')
        this.router.navigate(['/dashboard/manageTags']);
      },
      error: (err) => {
        this.isSubmitting = false;
        this.toastr.error('Failed to create tag. Please try again.')
      }
    });
  }

  onCancel(): void {
    if (this.tagForm.dirty) {
      const confirmLeave = confirm('You have unsaved changes. Are you sure you want to leave?');
      if (!confirmLeave) return;
    }
    this.router.navigate(['/dashboard/manageTag']);
  }

}
