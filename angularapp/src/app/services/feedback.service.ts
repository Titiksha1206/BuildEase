import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Feedback } from '../models/feedback.model';
import { Observable } from 'rxjs';
import { apiUrl } from '../app.constant';

@Injectable({
  providedIn: 'root'
})
export class FeedbackService {

  constructor(private http: HttpClient) { }

  sendFeedback(feedback: Feedback): Observable<Feedback>{
    return this.http.post<Feedback>(`${apiUrl}/api/feedback`, feedback);
  }

  getAllFeedbacksByUserId(userId: number): Observable<Feedback[]>{
    return this.http.get<Feedback[]>(`${apiUrl}/api/feedback/user/${userId}`);
  }

  deleteFeedback(feedbackId: number):Observable<void>{
    return this.http.delete<void>(`${apiUrl}/api/feedback/${feedbackId}`);
  }

  getFeedbacks(): Observable<Feedback[]>{
    return this.http.get<Feedback[]>(`${apiUrl}/api/feedback`);
  }
  
}
