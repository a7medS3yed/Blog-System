import { PostsService } from './../../core/services/posts.service';
import { Component, inject, OnInit } from '@angular/core';
import { PostCardComponent } from "../shared/post-card/post-card.component";
import { Icategory } from '../../core/interfaces/icategory';
import { Ipost } from '../../core/interfaces/ipost';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [PostCardComponent, CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {

  posts: Ipost[] = [];
  categories: Icategory[] = [];
  page = 1;
  pageSize = 5;
  totalPosts = 0;
  searchTerm = '';
  sort: string = '';
  categoryId: number | null = null;

  private readonly _postsService = inject(PostsService);
Math: any;

  ngOnInit(): void {
    this.loadCategories();
    this.loadPosts();
  }

  loadCategories(): void {
    this._postsService.getCategories().subscribe({
      next: (response) => {
        this.categories = response.data;
        // console.log(this.categories);

      }
    })
  }

  loadPosts(): void {
  const params = {
    page: this.page,
    pageSize: this.pageSize,
    search: this.searchTerm,   // ✅ must match backend property name
    categoryId: this.categoryId,
    sort: this.sort             // ✅ added sort parameter
  };

  this._postsService.getAllPosts(params).subscribe({
    next: (response) => {
      this.posts = response.data.items;
      this.totalPosts = response.data.totalCount;
    }
  });
}

  onSearch() {
    this.page = 1;
    this.loadPosts();
  }

  onSortChange(sort: string) {
    this.sort = sort;
    this.loadPosts();
  }

  onFilterCategory(catId: number | null) {
    this.categoryId = catId;
    this.page = 1;
    this.loadPosts();
  }

  onPageChange(newPage: number) {
    this.page = newPage;
    this.loadPosts();
  }

   trackByPostId(index: number, post: any): any {
    return post.id;
  }
}   