import { Component, inject } from '@angular/core';
import { ProfileService } from '../../core/services/profile.service';
import { Comment, Post, Profile, User } from '../../core/interfaces/profile';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-profile',
  imports: [CommonModule], // Add CommonModule for *ngIf, *ngFor, pipes
  templateUrl: './user-profile.component.html',
  styleUrl: './user-profile.component.css'
})
export class UserProfileComponent {
  private readonly _profileService = inject(ProfileService);
  userProfile: User | null = null;
  Posts: Post[] = [];
  comments: Comment[] = [];
  activeTab: 'posts' | 'comments' = 'posts'; // Add active tab state

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile() {
    this._profileService.getProfile().subscribe({
      next: res => {
        this.userProfile = res.data.user;
        console.log(this.userProfile?.role);
        this.Posts = res.data.posts;
        // console.log(this.Posts);
        this.comments = res.data.comments;
        // console.log(this.comments);
      },
      error: err => console.log(err)
    });
  }

  // Helper method to calculate total likes
  getTotalLikes(): number {
    return this.Posts.reduce((total, post) => total + (post.likes || 0), 0);
  }
}