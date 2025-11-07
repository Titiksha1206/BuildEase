package com.examly.springapp.model;

import java.time.LocalDate;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class FeedbackDTO {

    private Long feedbackId;
    private String feedbackText;
    private LocalDate date;
    private String category;
    private String username;
    private String email;
    private String mobileNumber;


}
