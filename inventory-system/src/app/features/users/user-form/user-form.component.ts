import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { UserService } from '../../../core/services/user/user.service';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.css'
})
export class UserFormComponent {
  designations = ['Admin', 'Manager', 'Clerk', 'Operator', 'Viewer'];

  user = {
    username: '',
    password: '',
    designation: ''
  };

  showPassword = false;

  constructor(
    private userService: UserService,
    private router: Router,
    private toastr: ToastrService
  ) {}

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  saveUser(form: NgForm): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      this.toastr.error('Please fill in all required fields.', 'Validation Error');
      return;
    }

    this.userService.registerUser(this.user)
      .subscribe({
        next: () => {
          this.toastr.success('User created successfully.', 'Success');
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          console.error(err);
          this.toastr.error(
            err.error?.message || 'Failed to create user.',
            'Error'
          );
        }
      });
  }

  goBack(): void {
    this.router.navigate(['/dashboard']);
  }
}
