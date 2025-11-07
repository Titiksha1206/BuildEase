import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Material } from '../models/material.model';
import { apiUrl } from '../app.constant';

@Injectable({
  providedIn: 'root'
})
export class MaterialService {

  constructor(private http:HttpClient) { }
  getAllMaterials():Observable<any>{
    return this.http.get<any>(`${apiUrl}/api/material`);
  }

  getMaterialById(materialId:number):Observable<Material>{
    return this.http.get<Material>(`${apiUrl}/api/material/${materialId}`);

  }
  addMaterial(material:Material):Observable<Material>{
    return this.http.post<Material>(`${apiUrl}/api/material`,material);
  }
  updateMaterial(materialId:number,material:Material):Observable<Material>{
    return this.http.put<Material>(`${apiUrl}/api/material/${materialId}`,material);
  }
  deleteMaterial(materialId:number):Observable<void>{
    return this.http.delete<void>(`${apiUrl}/api/material/${materialId}`);
  }
}
