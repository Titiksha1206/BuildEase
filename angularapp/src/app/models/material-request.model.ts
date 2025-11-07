import { Material } from './material.model';
import { User } from './user.model';

export interface MaterialRequest {
  materialRequestId?: number;
  
  user: User; 
  material: Material; 
  quantity: number;
  urgencyLevel: string; 
  requestDate: Date;
  preferredDeliveryDate: Date; 
  timeSlot: string;
  status: string; 
  deliveryAddress: string;
  contactNumber: string;
  comments: string;
}
