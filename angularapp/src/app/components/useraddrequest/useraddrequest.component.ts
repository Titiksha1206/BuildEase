import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidatorFn, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Material } from 'src/app/models/material.model';
import { AuthService } from 'src/app/services/auth.service';
import { MaterialRequestService } from 'src/app/services/material-request.service';
import { MaterialService } from 'src/app/services/material.service';

@Component({
  selector: 'app-useraddrequest',
  templateUrl: './useraddrequest.component.html',
  styleUrls: ['./useraddrequest.component.css']
})
export class UseraddrequestComponent implements OnInit {
onBack() {
  this.router.navigate(['/userviewmaterial']);
}
selectedMaterialId:number=0
selectedMaterial:Material
requestForm: FormGroup;
showSuccessPopup=false;
constructor(private fb: FormBuilder,private materialService:MaterialService,private route: ActivatedRoute,private router:Router,private ser:MaterialRequestService,private authService: AuthService) {}

ngOnInit(): void {
  

  this.route.queryParams.subscribe(params => {
    this.selectedMaterialId = +params['materialId'];
    this.materialService.getMaterialById(this.selectedMaterialId).subscribe(material => {
      this.selectedMaterial = material;
      console.log('Fetched Material:', this.selectedMaterial);
    });
  });
  

  this.requestForm = this.fb.group({
    deliveryAddress: ['', [Validators.required, Validators.minLength(12)]],
    contactNumber: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
    quantity: [null, [Validators.required, Validators.min(1)]],
    urgencyLevel: ['', [Validators.required]],
    preferredDeliveryDate: ['', [Validators.required, this.futureDateValidator()]],
    timeSlot: [''],
    comments: ['',[Validators.minLength(3)]]
  });
}


// Custom Validator for future dates
 futureDateValidator(): ValidatorFn {
  return (control: AbstractControl) => {
    const selectedDate = new Date(control.value);
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Remove time for comparison
    return selectedDate < today ? { pastDate: true } : null;
  };
}

onSubmit(): void {
  if (this.requestForm.valid && this.selectedMaterial) {
    const userId = this.authService.getAuthenticatedUserId();

    const requestPayload = {
      ...this.requestForm.value,
      user: {
        userId: userId // Only userId is passed
      },
      material: this.selectedMaterial // Full material object
    };

    console.log('Submitting request payload:', requestPayload);

    this.ser.addMaterialRequest(requestPayload).subscribe(() => {
      console.log("Request submitted successfully.");
      this.showSuccessPopup = true;
    }, error => {
      console.error("Error submitting request:", error);
    });
  } else {
    console.warn("Form is invalid or material not loaded.");
  }
}
onPopupOk(): void {
  // this.router.navigate(['/userviewmaterial']);
  this.router.navigate(['/userrequests/my']);
}
}
