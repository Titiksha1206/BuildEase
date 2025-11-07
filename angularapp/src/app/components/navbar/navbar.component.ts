import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { AUTHENTICATED_USER, ROLE } from 'src/app/services/auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  
  showLogoutPopup: boolean = false;

  constructor(private router: Router, private authService: AuthService) { }

  ngOnInit(): void {
    // Initialization is simple since we use synchronous getters
  }

  // --- Synchronous Getters for Template ---

  get isLoggedIn(): boolean {
    return this.authService.isLoggedin();
  }

  get userName(): string {
    return localStorage.getItem(AUTHENTICATED_USER) || "";
  }

  get userRole(): string | null {
    return this.authService.getAuthenticatedRole();
  }

  get isAdmin(): boolean {
    return this.authService.getAuthenticatedRole() === 'ADMIN';
  }

  get isUser(): boolean {
    return this.authService.getAuthenticatedRole() === 'USER';
  }
  
  // --- Dropdown States (Combined from Admin/User Navs) ---
  showMaterialsDropdown: boolean = false; 
  showFeedbackDropdown: boolean = false;
  
  navigate(path: string): void {
    this.router.navigate([path]);
    this.showMaterialsDropdown = false; 
    this.showFeedbackDropdown = false;
  }
  
  // --- Logout Logic ---

  confirmLogout(): void {
    this.showLogoutPopup = true;
  }

  // logoutConfirmed(): void {
  //   this.authService.logout();
  //   this.showLogoutPopup = false;
  //   this.router.navigate(["/login"]); // Navigate to login page
  // }

  // cancelLogout(): void {
  //   this.showLogoutPopup = false;
  // }


  logoutConfirmed(): void {
    // localStorage.removeItem('token');
    //  localStorage.removeItem('username');
    //  localStorage.removeItem('userRole');
    //  localStorage.removeItem('userId');
    this.authService.logout();
    this.showLogoutPopup = false;
    this.router.navigate(["/login"]); 
  }

  cancelLogout(): void {
    this.showLogoutPopup = false;
    document.body.style.overflow = 'auto';
  }

}
