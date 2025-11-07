import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { MaterialRequest } from '../models/material-request.model';
import { apiUrl } from '../app.constant';

@Injectable({
  providedIn: 'root'
})
export class MaterialRequestService {

  constructor(private http:HttpClient) { }
  getAllMaterialRequests(){
    return this.http.get<MaterialRequest[]>(`${apiUrl}/api/materialRequest`);
  }
  getMaterialRequestByUserId(userId:number){
    return this.http.get<MaterialRequest[]>(`${apiUrl}/api/materialRequest/user/${userId}`);
  }
  addMaterialRequest(materialRequest:MaterialRequest){
    return this.http.post<MaterialRequest>(`${apiUrl}/api/materialRequest`,materialRequest);
  }
  updateMaterialRequest(materialRequestId:number,request:MaterialRequest){
    return this.http.put<MaterialRequest>(`${apiUrl}/api/materialRequest/${materialRequestId}`,request);
  }
  deleteMaterialRequest(materialRequestId:number){
    return this.http.delete<void>(`${apiUrl}/api/materialRequest/${materialRequestId}`);
  }
  getAdminInsights(){
    return this.http.get<any[]>(`${apiUrl}/api/materialRequest/admin/insights`)
  }
}
