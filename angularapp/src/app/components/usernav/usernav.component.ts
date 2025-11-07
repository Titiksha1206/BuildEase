import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-usernav',
  templateUrl: './usernav.component.html',
  styleUrls: ['./usernav.component.css']
})
export class UsernavComponent {
  // showMaterialsDropdown = false;
  // showFeedbackDropdown = false;

  constructor() {}

  // Toggle dropdowns
  // toggleMaterialsDropdown(): void {
  //   this.showMaterialsDropdown = !this.showMaterialsDropdown;
  //   this.showFeedbackDropdown = false;
  // }

  // toggleFeedbackDropdown(): void {
  //   this.showFeedbackDropdown = !this.showFeedbackDropdown;
  //   this.showMaterialsDropdown = false;
  // }

  // ✅ Navigation using navigateByUrl for full paths
  // navigate(path: string): void {
  //   this.router.navigateByUrl(path);
  //   this.showMaterialsDropdown = false;
  //   this.showFeedbackDropdown = false;
  // }
}
 