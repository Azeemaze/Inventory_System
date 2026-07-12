import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';

import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule]
    });
    service = TestBed.inject(AuthService);
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should expose menu access based on designation', () => {
    service.setCurrentUser({ username: 'admin', designation: 'Admin' });
    expect(service.hasMenuAccess('users')).toBeTrue();
    expect(service.hasMenuAccess('products:add')).toBeTrue();

    service.setCurrentUser({ username: 'clerk', designation: 'Clerk' });
    expect(service.hasMenuAccess('users')).toBeFalse();
    expect(service.hasMenuAccess('products:add')).toBeFalse();
    expect(service.hasMenuAccess('products:issue')).toBeTrue();
  });

  it('should update authentication state when logging out', () => {
    localStorage.setItem('token', 'test-token');
    const states: boolean[] = [];
    const subscription = service.isAuthenticated$.subscribe((state) => states.push(state));

    service.logout();

    expect(service.isAuthenticated()).toBeFalse();
    expect(states.at(-1)).toBeFalse();
    subscription.unsubscribe();
  });
});
