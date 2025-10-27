import { PostsService } from './../../core/services/posts.service';
import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ReactionService } from '../../core/services/reaction.service';
import { Item } from '../../core/interfaces/ipost';
import { ActivatedRoute, Router } from '@angular/router';
import { IComment, IReaction } from '../../core/interfaces/icomment';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-post-details',
  imports: [CommonModule, FormsModule],
  templateUrl: './post-details.component.html',
  styleUrl: './post-details.component.css'
})
export class PostDetailsComponent implements OnInit {

  private readonly _ReactionService = inject(ReactionService);
  private readonly _PostsService = inject(PostsService);
  private readonly _Router = inject(ActivatedRoute);
  private readonly _toaster = inject(ToastrService);
  
  postId: number = 0;
  post: Item = {} as Item;
  comments: IComment[] = [];
  reactionResult!: IReaction;
  like: Number = 0;
  dislike: Number = 0;
  newContent: string = '';
  
  // Loading states
  isCommentLoading: boolean = false;
  isLiking: boolean = false;
  isDisliking: boolean = false;
  hasReacted: boolean = false;
  isLoadingComments: boolean = false;
  
  // Lazy loading pagination
  currentPage: number = 1;
  pageSize: number = 10; // Load 10 comments at a time
  totalComments: number = 0;
  hasMoreComments: boolean = false;

  ngOnInit(): void {
    this.postId = Number(this._Router.snapshot.paramMap.get('id'));
    this.loadPost();
    this.loadComments(1); // Load first page
    this.loadReacions();
  }

  loadPost() {
    this._PostsService.getPostById(this.postId).subscribe({
      next: res => {
        this.post = res.data;
      },
      error: err => {
        console.error('Error loading post:', err);
      }
    });
  }

  loadComments(page: number = 1) {
    this.isLoadingComments = true;

    // If your API supports pagination, pass page and pageSize parameters
    // Adjust this based on your actual API endpoint structure
    this._ReactionService.getComments(
      this.postId.toString(),
    ).subscribe({
      next: res => {
        if (page === 1) {
          // First page - replace comments
          this.comments = res.data;
        } else {
          // Subsequent pages - append comments
          this.comments = [...this.comments, ...res.data];
        }
        
        // Update pagination info
        // Adjust these based on your API response structure
        this.totalComments = res.total || res.data.length;
        this.hasMoreComments = this.comments.length < this.totalComments;
        this.currentPage = page;
        this.isLoadingComments = false;
      },
      error: err => {
        console.error('Error loading comments:', err);
        this.isLoadingComments = false;
      }
    });
  }

  loadMoreComments() {
    if (!this.isLoadingComments && this.hasMoreComments) {
      this.loadComments(this.currentPage + 1);
    }
  }

  addLike() {
    if (this.isLiking || this.hasReacted) return;

    this.isLiking = true;

    this._ReactionService.addLike(this.postId.toString()).subscribe({
      next: res => {
        this._toaster.success('like added successfully')
        this.loadReacions();
        this.hasReacted = true;
        this.isLiking = false;
      },
      error: err => {
        console.error('Error adding like:', err);
        this.isLiking = false;
      }
    });
  }

  addDisLike() {
    if (this.isDisliking || this.hasReacted) return;

    this.isDisliking = true;

    this._ReactionService.addDisLike(this.postId.toString()).subscribe({
      next: res => {
        this._toaster.success('disLike added successufully')
        this.loadReacions();
        this.hasReacted = true;
        this.isDisliking = false;
      },
      error: err => {
        console.error('Error adding dislike:', err);
        this.isDisliking = false;
      }
    });
  }

  loadReacions() {
    this._ReactionService.getReactions(this.postId.toString()).subscribe({
      next: res => {
        this.reactionResult = res.data;
        this.like = this.reactionResult.likes;
        this.dislike = this.reactionResult.dislikes;
      },
      error: err => {
        console.error('Error loading reactions:', err);
      }
    });
  }

  addComment() {
    if (!this.newContent.trim() || this.isCommentLoading) return;

    const data = {
      postId: this.postId,
      content: this.newContent
    };

    this.isCommentLoading = true;

    this._ReactionService.addComment(data).subscribe({
      next: res => {
        this._toaster.success('comment added successfully')
        this.newContent = '';
        // Add new comment to the beginning of the list
        this.comments.unshift(res.data);
        this.totalComments++;
        this.isCommentLoading = false;
      },
      error: err => {
        console.error('Error adding comment:', err);
        this.isCommentLoading = false;
      }
    });
  }

  deleteComment(commentId: number) {
    this._ReactionService.delteComment(commentId.toString()).subscribe({
      next: res => {
        this._toaster.success('comment deleted successfully')
        // Remove comment from local array instead of reloading all
        this.comments = this.comments.filter(c => c.id !== commentId);
        this.totalComments--;
      },
      error: err => {
        console.error('Error deleting comment:', err);
      }
    });
  }
}