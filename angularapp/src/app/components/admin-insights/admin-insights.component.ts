import { Component, OnInit } from '@angular/core';
import { MaterialRequestService } from '../../services/material-request.service'; // Adjust path as needed

@Component({
  selector: 'app-admin-insights',
  templateUrl: './admin-insights.component.html',
  styleUrls: ['./admin-insights.component.css']
})
export class AdminInsightsComponent implements OnInit {
  userInsights: any[] = [];
  selectedUserOrders: any[] = [];
  showOrdersModal: boolean = false;
  isLoading: boolean = true;
  errorMessage: string = '';
  searchTerm: any;
  filteredInsights: any = [];

  constructor(private materialRequestService: MaterialRequestService) { }

  ngOnInit(): void {
    this.fetchAdminInsights();
  }

  fetchAdminInsights(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.materialRequestService.getAdminInsights().subscribe({
      next: (data) => {
        this.userInsights = data;
        this.userInsights = this.userInsights.filter((user) => {
          return user.role && user.role.toLowerCase() === 'user';
        })
        this.isLoading = false;
        //[span_0](start_span)// The API specification says the response returns insights as a list of user statistics.[span_0](end_span)
      },
      error: (err) => {
        console.error('Error fetching admin insights:', err);
        this.errorMessage = 'Failed to load user insights. Please try again.';
        this.isLoading = false;
      }
    });
  }
  // get filteredInsights(): any[] {
  //   if (!this.searchTerm) {
  //     return this.userInsights;
  //   }
  //   const term = this.searchTerm.toLowerCase();
  //   return this.userInsights.filter(insight => 
  //    // [span_1](start_span)// User data includes email, which is used for searching.[span_1](end_span)
  //     JSON.stringify(insight).includes(term)
  //   );
  // }

  //@param insight The individual user insight object containing the list of actual requests (orders).

  viewOrders(insight: any): void {
    // Backend sends "requests", not "orders"
    this.selectedUserOrders = insight.requests || [];
    this.showOrdersModal = true;
  }

  closeOrdersModal(): void {
    this.showOrdersModal = false;
    this.selectedUserOrders = [];
  }
}
