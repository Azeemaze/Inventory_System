import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

    username = '';
  password = '';

  constructor(private auth: AuthService, private router: Router,private toastr: ToastrService) {}

  //  login() {
  //   if (this.auth.login(this.username, this.password)) {
  //     this.toastr.success('Successfully logged in', 'Success');
  //     this.router.navigate(['/dashboard']);
  //   } else {
  //     // alert('Invalid credentials');
  //     this.toastr.error('Invalid credentials', 'Error');
  //   }
  // }
  login() {

  this.auth.login(this.username, this.password)
    .subscribe({
      next: (response) => {
        // console.log("response",response.token)
        localStorage.setItem('token', response.token);
        this.toastr.success(
          'Successfully logged in',
          'Success'
        );

        this.router.navigate(['/dashboard']);
      },

      error: (err) => {

        this.toastr.error(
          err.error?.message || 'Invalid credentials',
          'Error'
        );
      }
    });

}

}
