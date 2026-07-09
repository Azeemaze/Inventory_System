import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private http: HttpClient) {}

  registerUser(user: any): Observable<any> {
    return this.http.post('users/register', user);
  }

  getUsers(): Observable<any> {
    return this.http.get('users/getUsers');
  }
}
