import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:3000/api/auth';

  constructor(private http: HttpClient) { }
  private isLoggedIn = false;


  //   login(username: string, password: string): boolean {
  //   if (username === 'admin' && password === '1234') {
  //     this.isLoggedIn = true;
  //     localStorage.setItem('token', 'dummy-token');
  //     return true;
  //   }
  //   return false;
  // }

  login(username: string, password: string): Observable<any> {

    return this.http.post<any>(`${this.apiUrl}/login`, {
      username,
      password
    }).pipe(
      tap((response) => {
        localStorage.setItem('token', response.token);
      })
    );
  }


//   isAuthenticated() {
//     return this.isLoggedIn;
//   }

//   logout() {
//   this.isLoggedIn = false;
// }
// isAuthenticated(): boolean {
//     return !!localStorage.getItem('token');
//   }

isAuthenticated(): boolean {
  if (typeof localStorage !== 'undefined') {
    return !!localStorage.getItem('token');
  }
  return false;
}

  logout() {
    localStorage.removeItem('token');
  }
}
