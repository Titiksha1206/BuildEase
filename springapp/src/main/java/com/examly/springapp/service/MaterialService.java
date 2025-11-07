package com.examly.springapp.service;

import java.util.List;
import java.util.Optional;

import com.examly.springapp.model.Material;

public interface MaterialService {
    Material addMaterial(Material material);
    Optional<Material> getMaterialById(long materialId);
    List<Material> getAllMaterials();
    Material updateMaterial(long materialId,Material material);
    Material deleteMaterial(long materialId);
    


}
