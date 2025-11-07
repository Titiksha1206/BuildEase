package com.examly.springapp.model;
import java.util.List;
import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor

public class Material {
    @Id
    @GeneratedValue
    private long materialId;
    private String materialName;
    private String description;
    private String category;
    private double pricePerUnit;
    private String unitType;
    private String availabilityStatus;


    @OneToMany(mappedBy = "material", cascade = CascadeType.ALL)
    @JsonIgnore
    private List<MaterialRequest> materialRequests;

    @OneToMany(mappedBy = "material", cascade = CascadeType.ALL)
    @JsonIgnore
    private List<Feedback> feedbacks;


}
