package com.examly.springapp.model;
import java.time.LocalDate;
import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
public class Feedback {
    @GeneratedValue
    @Id

   private long feedbackId;
   private String feedbackText; 
   private LocalDate date;
   @ManyToOne
   @JoinColumn(name = "userId", nullable = false)
   @JsonBackReference
   private User user;
   @ManyToOne
   @JoinColumn(name = "materialId", nullable = true)
   private Material material;
   private String category;

}
