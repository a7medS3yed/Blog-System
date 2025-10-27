import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {
   token = localStorage.getItem('token'); // or however you store it
    headers = {
    Authorization: `Bearer ${this.token}`
   };

  constructor(private readonly _HttpClient:HttpClient) { }
  getProfile() : Observable<any>{
    return this._HttpClient.get('https://localhost:7101/api/profile', {headers:this.headers});
  }
}
