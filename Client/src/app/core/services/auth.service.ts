import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { LoginRequest, UserResponse } from '../interfaces/login-request';
import { RegisterRequest } from '../interfaces/register-request';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  
  private _baseUrl:string = "https://localhost:7101/api/auth/";
  private currentUserSubject = new BehaviorSubject<any>(this.getCurrentUserFromLocalStorage());
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(private _HttpClient:HttpClient) { }


  login(data:LoginRequest):Observable<UserResponse> {
    return this._HttpClient.post<UserResponse>(`${this._baseUrl}login`, data).pipe(
      map(user => {
        localStorage.setItem('user', JSON.stringify(user));
        localStorage.setItem('token', user.data.token);
        this.currentUserSubject.next(user);
        return user;
      }
    ));
  }

  register(data:RegisterRequest):Observable<string> {
    return this._HttpClient.post<string>(`https://localhost:7101/api/auth/register`, data);
  }

  logout():void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.currentUserSubject.next(null);
  }

  getCurrentUserFromLocalStorage(): any {
    const userJson = localStorage.getItem('user');
    return userJson ? JSON.parse(userJson) : null;
  }
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}
