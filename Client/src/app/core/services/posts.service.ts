import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PostsService {

  private baseUrl = 'https://localhost:7101/api/post';
  constructor(private readonly _HttpClient:HttpClient) { }

   token = localStorage.getItem('token'); // or however you store it
    headers = {
    Authorization: `Bearer ${this.token}`
   };

  getAllPosts(params:any) : Observable<any>{

     let httpParams = new HttpParams();

     for(const key in params){
       if(params[key] !== null && params[key] !== undefined){
         httpParams = httpParams.set(key, params[key]);
       }
     }

     return this._HttpClient.get<any>(this.baseUrl, {params: httpParams});
  }

  getPostById(id:number) : Observable<any>{
    return this._HttpClient.get<any>(`https://localhost:7101/api/post/${id}`);
  }

  getCategories() : Observable<any>{
    return this._HttpClient.get<any>(`https://localhost:7101/api/category`);
  }
  addCategory(data:any) : Observable<any>{
    return this._HttpClient.post<any>(`https://localhost:7101/api/category`, data, {headers:this.headers});
  }
  updateCategory(id:number, data:any) : Observable<any>{
    return this._HttpClient.put<any>(`https://localhost:7101/api/category/${id}`, data, {headers:this.headers});
  }
  deleteCategory(id:number) : Observable<any>{
    return this._HttpClient.delete<any>(`https://localhost:7101/api/category/${id}`, {headers:this.headers});
  }
  getTags() : Observable<any>{
    return this._HttpClient.get<any>(`https://localhost:7101/api/tag`);
  }
  addTag(data:any) : Observable<any>{
    return this._HttpClient.post<any>(`https://localhost:7101/api/tag`, data, {headers:this.headers});
  }
  updateTag(id:number, data:any) : Observable<any>{
    return this._HttpClient.put<any>(`https://localhost:7101/api/tag/${id}`, data, {headers:this.headers});
  }
  deleteTag(id:number) : Observable<any>{
    return this._HttpClient.delete<any>(`https://localhost:7101/api/tag/${id}`, {headers:this.headers});
  }
  createPost(data:any) : Observable<any>{
    return this._HttpClient.post<any>(`https://localhost:7101/api/post`, data, {headers:this.headers});
  }
  updatatePost(id:number, data:any) : Observable<any>{
    return this._HttpClient.put<any>(`https://localhost:7101/api/post/${id}`, data, {headers:this.headers});
  }
  deletePost(id:number) : Observable<any>{
    return this._HttpClient.delete<any>(`https://localhost:7101/api/post/${id}`, {headers:this.headers});
  } 
}

