import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { User } from '../models/user.model';
import { Login } from '../models/login.model';
import { apiUrl } from '../app.constant';

// Constants stored in the service file itself
export const AUTHENTICATED_USER = 'authenticatedUser';
export const TOKEN = 'token';
export const USER_ID = 'userId';
export const ROLE = 'role';
export const PAGE_ID = 'pageId'; 

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http: HttpClient) { }

  // --- API Calls ---

  register(user: User): Observable<any> {
    return this.http.post(`${apiUrl}/api/register`, user);
  }

  // MODIFIED: Uses the internal API_BASE_URL
  login(loginData: Login): Observable<any> {
    return this.http.post<any>(`${apiUrl}/api/login`, loginData).pipe(
      map(
        data => {
          // Store data required for authentication and state management
          localStorage.setItem(USER_ID, "" + data.userId);
          localStorage.setItem(AUTHENTICATED_USER, data.username); 
          localStorage.setItem(TOKEN, `Bearer ${data.token}`); 
          localStorage.setItem(ROLE, data.userRole.toUpperCase()); // Ensure role is uppercase
          return data;
        }
      )
    );
  }

  // --- Utility for other services (MANDATORY for security) ---
  public getAuthHeaders(): HttpHeaders {
    const token = this.getAuthenticatedToken();
    let headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    
    if (token) {
        // Sets the 'Authorization: Bearer <token>' header
        headers = headers.set('Authorization', token);
    }
    return headers;
  }
  
  // --- State Getters (Synchronous) ---

  isLoggedin(): boolean {
    let user = localStorage.getItem(AUTHENTICATED_USER);
    return !(user == null);
  }

  logout(): void { 
    localStorage.clear(); 
  }

  getAuthenticatedUserId(): number {
    return parseInt(localStorage.getItem(USER_ID) || "0");
  }
  getAuthenticatedUser() {
    return localStorage.getItem(AUTHENTICATED_USER);
  }


  getAuthenticatedRole(): string | null {
    return localStorage.getItem(ROLE);
  }

  getAuthenticatedToken(): string | null {
    if (this.isLoggedin())
      return localStorage.getItem(TOKEN);
    return null;
  }
  
  // --- Role Checkers (Standardized to uppercase 'ADMIN'/'USER') ---
  isAdmin(): boolean { 
    return this.getAuthenticatedRole() === 'ADMIN'; 
  }

  isUser(): boolean { 
    return this.getAuthenticatedRole() === 'USER'; 
  }
}
