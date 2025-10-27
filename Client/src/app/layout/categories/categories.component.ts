import { PostsService } from './../../core/services/posts.service';
import { Component } from '@angular/core';
import { Icategory } from '../../core/interfaces/icategory';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-categories',
  imports: [CommonModule],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css'
})
export class CategoriesComponent {

  categories: Icategory[] = [];
  loading = true;
  errorMessage = '';

  constructor(private readonly PostsService: PostsService){}
  ngOnInit(): void {
    this.LoadCategories();
  }
  LoadCategories() {
    this.PostsService.getCategories().subscribe({
      next: (res) => {
        this.categories = res.data;
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = err.message;
        this.loading = false;
      }
    });
  }
}
