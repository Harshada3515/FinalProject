package com.Backend.service;

import com.Backend.DTO.ProductDTO;
import com.Backend.DTO.SpecificationDTO;
import com.Backend.entity.*;
import com.Backend.repository.CategoryRepository;
import com.Backend.repository.CompanyRepository;
import com.Backend.repository.ProductRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ProductService {
    private final ProductRepository repo;
    private final CategoryRepository categoryRepository;
    private final CompanyRepository companyRepository;

    public ProductService(ProductRepository repo, CategoryRepository categoryRepository, CompanyRepository companyRepository) {
        this.repo = repo;
        this.categoryRepository = categoryRepository;
        this.companyRepository = companyRepository;
    }

    public Product save(ProductDTO dto){
        Category category = categoryRepository.findById(dto.getCategoryId()).orElseThrow(() -> new RuntimeException("Category Not Found"));

        Company company = companyRepository.findById(dto.getCompanyId()).orElseThrow(() -> new RuntimeException("Company Not Found"));

        Product product = new Product();
        product.setName(dto.getName());
        product.setAvailable(dto.getAvailable() != null? dto.getAvailable() : Boolean.TRUE);
        product.setPrice(dto.getPrice());
        product.setStock(dto.getStock());
        product.setCreatedAt(LocalDateTime.now());

        product.setCategory(category);
        product.setCompany(company);

        if(dto.getImageurls() != null){
            boolean isPrimary = true;
            for(String img : dto.getImageurls()){
                ProductImage image = new ProductImage();
                image.setImageUrl(img);
                image.setPrimary(isPrimary);
                image.setProduct(product);
                product.getImages().add(image);
                isPrimary=false;
            }
        }

        if(dto.getSpecifications() != null){
            for(SpecificationDTO specDto: dto.getSpecifications()){
                ProductSpecification specification = new ProductSpecification();
                specification.setName(specDto.getName());
                specification.setValue(specDto.getValue());
                specification.setProduct(product);
                product.getSpecifications().add(specification);
            }
        }

        Product save = repo.save(product);
        return save;
    }

    public Product update(Long id,ProductDTO dto){
        Product product = repo.findById(id).orElseThrow(() -> new RuntimeException("Product not found"));

        Category category = categoryRepository.findById(dto.getCategoryId()).orElseThrow(() -> new RuntimeException("Category Not Found"));

        Company company = companyRepository.findById(dto.getCompanyId()).orElseThrow(() -> new RuntimeException("Company Not Found"));

        product.setName(dto.getName());
        product.setAvailable(dto.getAvailable() != null? dto.getAvailable() : Boolean.TRUE);
        product.setPrice(dto.getPrice());
        product.setStock(dto.getStock());
        product.setCreatedAt(LocalDateTime.now());

        product.setCategory(category);
        product.setCompany(company);

        if(dto.getImageurls() != null){
            boolean isPrimary = true;
            for(String img : dto.getImageurls()){
                ProductImage image = new ProductImage();
                image.setImageUrl(img);
                image.setPrimary(isPrimary);
                image.setProduct(product);
                product.getImages().add(image);
                isPrimary=false;
            }
        }

        if(dto.getSpecifications() != null){
            for(SpecificationDTO specDto: dto.getSpecifications()){
                ProductSpecification specification = new ProductSpecification();
                specification.setName(specDto.getName());
                specification.setValue(specDto.getValue());
                specification.setProduct(product);
                product.getSpecifications().add(specification);
            }
        }

        Product save = repo.save(product);
        return save;
    }

    public List<Product> getAll(){
        return repo.findAll();
    }

    public Product getById(Long id){
       return repo.findById(id).orElseThrow(() -> new RuntimeException("Product not found"));
    }

    public void delete(Long id){
        Product product = repo.findById(id).orElseThrow(() -> new RuntimeException("Product not found"));
        repo.delete(product);
    }
}
