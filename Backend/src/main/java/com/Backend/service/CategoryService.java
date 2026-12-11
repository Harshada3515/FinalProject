package com.Backend.service;

import com.Backend.entity.Category;
import com.Backend.repository.CategoryRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CategoryService {

    private final CategoryRepository categoryRepository;

    public CategoryService(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }


    public Category save(Category category){
        if(category.getName() != null && categoryRepository.existsByName(category.getName())){
            throw new RuntimeException("Category Already Exists");
        }
        else{
            return categoryRepository.save(category);
        }

    }

    public Category update(Long id,Category category){
        Category existing = categoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Category not found"));

        existing.setName(category.getName());
        existing.setImageUrl(category.getImageUrl());
        return categoryRepository.save(existing);
    }

    public void delete(Long id){
        categoryRepository.deleteById(id);
    }

    public List<Category> getAll(){
        return categoryRepository.findAll();
    }

    public Category getById(Long id){
        return categoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Category not found"));
    }
}

