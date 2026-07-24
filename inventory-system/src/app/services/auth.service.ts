import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';

interface AuthUser {
  username: string;
  designation?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // private apiUrl = 'http://localhost:3000/api/auth';
  private apiUrl = `/auth`;
  private currentUser: AuthUser | null = null;
  private readonly authenticatedSubject = new BehaviorSubject<boolean>(this.hasStoredToken());

  /** Emits whenever the user logs in or logs out. Components can subscribe to this state. */
  readonly isAuthenticated$ = this.authenticatedSubject.asObservable();

  private readonly roleMenuAccess: Record<string, string[]> = {
    Admin: ['dashboard', 'products', 'products:add', 'products:issue', 'products:issue:view', 'users', 'users:add'],
    Manager: ['dashboard', 'products', 'products:add', 'products:issue', 'products:issue:view'],
    Clerk: ['dashboard', 'products', 'products:issue'],
    Operator: ['dashboard', 'products:issue'],
    Viewer: ['dashboard', 'products']
  };

  constructor(private http: HttpClient) {
    this.restoreCurrentUser();
  }

  login(username: string, password: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, {
      username,
      password
    }).pipe(
      tap((response) => {
        console.log("res",response)
        const designation = response?.user?.designation || response?.designation || this.getDesignationForUsername(username);
        this.setCurrentUser({ username, designation });

        if (typeof localStorage !== 'undefined' && response?.token) {
          localStorage.setItem('token', response.token);
        }

        this.authenticatedSubject.next(!!response?.token);
      })
    );
  }

  isAuthenticated(): boolean {
    return this.authenticatedSubject.value;
  }

  setCurrentUser(user: AuthUser | null): void {
    this.currentUser = user ? { username: user.username, designation: user.designation || 'Viewer' } : null;

    if (typeof localStorage !== 'undefined') {
      if (this.currentUser) {
        localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
      } else {
        localStorage.removeItem('currentUser');
      }
    }
  }

  getCurrentUser(): AuthUser | null {
    return this.currentUser;
  }

  hasMenuAccess(menuKey: string): boolean {
    const designation = this.currentUser?.designation || this.getDesignationForUsername(this.currentUser?.username);
    const allowedMenus = this.roleMenuAccess[designation] || this.roleMenuAccess['Viewer'];
    return allowedMenus.includes(menuKey);
  }

  logout() {
    this.currentUser = null;

    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem('token');
      localStorage.removeItem('currentUser');
    }

    this.authenticatedSubject.next(false);
  }

  private restoreCurrentUser(): void {
    if (typeof localStorage === 'undefined') {
      return;
    }

    const storedUser = localStorage.getItem('currentUser');
    if (!storedUser) {
      return;
    }

    try {
      this.currentUser = JSON.parse(storedUser) as AuthUser;
    } catch {
      localStorage.removeItem('currentUser');
    }
  }

  private hasStoredToken(): boolean {
    return typeof localStorage !== 'undefined' && !!localStorage.getItem('token');
  }

  private getDesignationForUsername(username?: string): string {
    if (!username) {
      return 'Viewer';
    }

    return username.toLowerCase() === 'admin' ? 'Admin' : 'Viewer';
  }
}
