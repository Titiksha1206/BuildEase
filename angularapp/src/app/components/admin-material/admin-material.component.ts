import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MaterialService } from 'src/app/services/material.service';
import { Material } from 'src/app/models/material.model';
import { of } from 'rxjs';
import { switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-admin-material',
  templateUrl: './admin-material.component.html',
  styleUrls: ['./admin-material.component.css']
})
export class AdminMaterialComponent implements OnInit {
  createMaterialForm!: FormGroup;
  isEditing: boolean = false;
  materialId!: number;
 
  showModal: boolean = false;
  modalMessage: string = '';
  formSubmitted: boolean = false;
 
  categories: string[] = ['Cement', 'Metal', 'Wood', 'Tiles', 'Electrical'];
  unitTypes: string[] = ['kg', 'ton', 'piece', 'unit', 'meter', 'SqFt'];
  availabilityStatuses: string[] = ['In Stock', 'Out of Stock'];
 
 
  constructor(
    private fb: FormBuilder,
    private materialService: MaterialService,
    private router: Router,
    private route: ActivatedRoute
  ) { }
 
  ngOnInit(): void {
    this.createMaterialForm = this.fb.group({
      materialName: ['', Validators.required],
      description: ['', Validators.required],
      category: ['', Validators.required],
      pricePerUnit: [null, [Validators.required, Validators.min(0.01)]],
      unitType: ['', Validators.required],
      availabilityStatus: ['In Stock', Validators.required]
    });
 
    this.route.paramMap.pipe(
      switchMap(params => {
        const id = params.get('id');
        if (id) {
          this.isEditing = true;
          this.materialId = +id;
          return this.materialService.getMaterialById(this.materialId);
        }
        return of(null);
      })
    ).subscribe({
      next: (data: Material | null) => {
        if (data) {
          this.createMaterialForm.patchValue(data);
        }
      },
      error: (err) => {
        console.error('Error loading material for editing:', err);
        this.router.navigate(['/adminViewMaterial']);
      }
    });
  }
 
 
  get f() {
    return this.createMaterialForm.controls;
  }
  handleSubmit(): void {
    this.formSubmitted = true;
    if (this.createMaterialForm.invalid) {
      console.log('Form is invalid. Cannot submit.');
      return;
    }
    const material: Material = this.createMaterialForm.value;
    if (this.isEditing) {
      this.materialService.updateMaterial(this.materialId, material).subscribe({
        next: () => {
          this.showCustomModal('Material Updated Successfully!'); // Replaced alert()
        },
        error: (err) => {
          console.error('Update failed:', err);
          this.showCustomModal('Update Failed: Check server logs.');
        }
      });
    }
    else {
      this.materialService.addMaterial(material).subscribe({
        next: () => {
          this.showCustomModal('Material Added Successfully!');
          this.createMaterialForm.reset({ availabilityStatus: 'In Stock', category: '', unitType: '' });
          this.formSubmitted = false;
        },
        error: (err) => {
          console.error('Add failed:', err);
          this.showCustomModal('Add Failed: Check server logs.');
        }
      });
    }
  }
  showCustomModal(message: string): void {
    this.modalMessage = message;
    this.showModal = true;
  }
  onModalOk(): void {
    this.showModal = false;
      this.router.navigate(['/adminViewMaterial']);
    
  }
  closeModal(): void {
    this.router.navigate(['/adminViewMaterial']);
  }
}

