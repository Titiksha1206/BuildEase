package com.examly.springapp.service;
import java.util.List;
import com.examly.springapp.model.Feedback;
import com.examly.springapp.model.FeedbackDTO;

public interface FeedbackService {

   Feedback createFeeback(Feedback feedback);
   Feedback getFeedbackById(Long feedbackId);
    List<FeedbackDTO> getAllFeedbacks();
    Boolean deleteFeedback(Long feedbackId);
    List<Feedback> getFeedbacksByUserId(Long userId);
}
