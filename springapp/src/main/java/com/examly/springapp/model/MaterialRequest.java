package com.examly.springapp.model;

import java.time.LocalDate;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor

public class MaterialRequest {
    @Id
    @GeneratedValue
    Long materialRequestId;
    @ManyToOne
    @JoinColumn(name = "userId")
    User user;
    @ManyToOne
    @JoinColumn(name = "materialId")
    Material material;
    double quantity;
    String urgencyLevel;
    LocalDate requestDate = LocalDate.now();
    LocalDate preferredDeliveryDate;
    String timeSlot;
    String status = "Pending";
    String deliveryAddress;
    String contactNumber;
    String comments;
}
