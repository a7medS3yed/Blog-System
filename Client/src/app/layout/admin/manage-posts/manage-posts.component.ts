
import { Post } from '../../../core/interfaces/profile';

import { PostsService } from './../../../core/services/posts.service';
import { Component } from '@angular/core';
import { ProfileService } from '../../../core/services/profile.service';
import { Router, RouterLink, RouterModule } from '@angular/router';
import { Ipost, Item } from '../../../core/interfaces/ipost';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-manage-posts',
  imports: [CommonModule, RouterModule],
  templateUrl: './manage-posts.component.html',
  styleUrl: './manage-posts.component.css'
})
export class ManagePostsComponent {
  posts: Item[] = [];
  loading: boolean = true;
  error: string | null = null;
  userRole: string | null = null;
  user: any;

  constructor(private readonly _PostService:PostsService,
   private readonly _ProfileService:ProfileService,
    private readonly router:Router,
    private readonly _AuthService:AuthService,
    private toastr: ToastrService
  ) { }
  ngOnInit(): void {
     this.user = this._AuthService.getCurrentUserFromLocalStorage();
    this.userRole = this.user ? this.user.data.userName : null;
    this.loadPosts();

  }
  loadPosts() {
    this.loading = true;
      this._PostService.getAllPosts(null).subscribe({
      next: res => {
        this.posts = res.data.items;
        // console.log(this.posts);
        
        this.loading = false;
      }
    })
  }
  onAddPost() {
    this.router.navigate(['/create']);
  }

  onEditPost(id: number) {
    this.router.navigate([`/edit/${id}`]);
  }
   onDeletePost(id: number) {
    if (confirm('Are you sure you want to delete this post?')) {
      this._PostService.deletePost(id).subscribe({
        next: () => this.loadPosts(),
        error: (err) => this.toastr.error('Error deleting post: ' + err.message)
      });
    }
  }
}
