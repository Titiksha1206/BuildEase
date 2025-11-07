import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, NgForm, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { User } from 'src/app/models/user.model'; // Import the User Model

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {
  
  // Model object matches the structure needed for the User API
  newLogin: Partial<User & { confirmPassword: string }> = { 
    username: '',
    email: '',
    mobileNumber: '',
    password: '',
    confirmPassword: '', // Temporary field for frontend validation
    userRole: ''
  };

  // Properties for success modal and API errors
  showSuccessModal: boolean = false;
  errorMessage: string | null = null;
  formSubmitted: boolean = false; // Flag to show validation messages immediately

  constructor(private authService: AuthService, private router: Router) { }

  signUp(signUpForm: NgForm): void {
    this.formSubmitted = true;
    this.errorMessage = null;

    // 1. Frontend Form Validation Check (including password match)
    const passwordsMatch = this.newLogin.password === this.newLogin.confirmPassword;
    
    if (signUpForm.invalid || !passwordsMatch) {
      console.log("Form validation failed.");
      return;
    }
    
    // 2. Prepare Data (Exclude confirmPassword from API payload)
    const userToRegister: User = {
        username: this.newLogin.username!,
        email: this.newLogin.email!,
        mobileNumber: this.newLogin.mobileNumber!,
        password: this.newLogin.password!,
        userRole: this.newLogin.userRole!,
        // We don't need to pass userId here as it's auto-generated
    };

    // 3. API Call
    this.authService.register(userToRegister).subscribe({
      next: () => {
        // Success: Show the custom modal and reset the form
        signUpForm.resetForm();
        this.showSuccessModal = true;
      },
      error: (err) => {
        console.error('Registration failed:', err);
        // Display user-friendly error (e.g., if email/username already exists)
        if (err.status === 409) {
          this.errorMessage = 'Registration failed. This email or username may already be in use.';
        } else {
          this.errorMessage = 'Registration failed. Please try again later.';
        }
      }
    });
  }
  
  // Handles the 'OK' click on the success modal
  onModalOk(): void {
    this.showSuccessModal = false;
    // Upon successful completion, users will be directed to the login page
    this.router.navigate(['/login']);
  }
}
