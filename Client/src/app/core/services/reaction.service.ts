import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReactionService {

  private baseUrl = 'https://localhost:7101/api/';
    token = localStorage.getItem('token'); // or however you store it
    headers = {
    Authorization: `Bearer ${this.token}`
   };
  constructor(private readonly _HttpClient:HttpClient) { }

  getComments(postId:string):Observable<any>{
    return this._HttpClient.get(this.baseUrl + `comment/${postId}`);
  }
  addComment(data:any):Observable<any>{
    return this._HttpClient.post(this.baseUrl + `comment`,data,{headers:this.headers});
  }
  delteComment(commentId:string):Observable<any>{
    return this._HttpClient.delete(this.baseUrl + `comment/${commentId}`,{headers:this.headers});
  }
  addLike(id:string):Observable<any>{
    return this._HttpClient.post(`${this.baseUrl}PostReaction/${id}/like`,{},{headers:this.headers});
  }
  addDisLike(id:string):Observable<any>{
    return this._HttpClient.post(`${this.baseUrl}PostReaction/${id}/dislike`,{},{headers:this.headers});
  }
  getReactions(postId:string):Observable<any>{
    return this._HttpClient.get(`${this.baseUrl}postReaction/${postId}/reactions`);
  }
}
