import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { Login } from 'src/app/models/login.model'; // Import the Login Model


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  
  // Use the Login model for data binding consistency
  log: Login = {
    email: '',
    password: ''
  };
  
  errorMessage: string | null = null; // Property to display login errors
  
  // Flag to display validation messages immediately upon submit attempt
  formSubmitted: boolean = false; 


  constructor(private authService: AuthService, private router: Router) { }


  ngOnInit() {
    // Optional: Check if already logged in and redirect
    if (this.authService.isLoggedin()) {
      this.redirectToHome();
    }
  }
  
  redirectToHome(): void {
    const role = this.authService.getAuthenticatedRole();
    if (role === 'ADMIN') {
      this.router.navigate(['/home']);
    } else if (role === 'USER') {
      this.router.navigate(['/home']);
    } else {
      // Fallback if role is missing/corrupt
      this.authService.logout();
      this.router.navigate(['/login']);
    }
  }


  submit(loginForm: NgForm): void {
    this.formSubmitted = true; // Set flag to display errors immediately
    this.errorMessage = null; // Clear previous errors


    if (loginForm.valid) {
      // Pass the Login object (this.log) to the service
      this.authService.login(this.log).subscribe({
        next: () => {
          // Success: Check role and navigate
          loginForm.resetForm();
          this.redirectToHome(); 
        },
        error: (err) => {
          // Error: Display custom message for Invalid Email or Password (as required by screenshots)
          console.error('Login failed:', err);
          this.errorMessage = 'Invalid Email or Password';
        }
      });
    } else {
       // Optional: Set a general error if validation fails completely
       this.errorMessage = 'Please fix the errors above.';
    }
  }
}


