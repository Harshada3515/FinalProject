package com.Backend.service;

import com.Backend.entity.Company;
import com.Backend.repository.CompanyRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CompanyService {
    private final CompanyRepository repository;

    public CompanyService(CompanyRepository repository) {
        this.repository = repository;
    }

    public List<Company> getAll(){
       return repository.findAll();
    }

    public Company getById(Long id){
        return repository.findById(id).orElseThrow(() -> new RuntimeException("Company Not Found"));
    }

    public Company saveCompany(Company company){
        if(company.getName() !=null && repository.existsByName(company.getName())){
            throw  new RuntimeException("Company Already Exists");
        }
        else {
            Company save = repository.save(company);
            return save;
        }
    }

    public Company updateCompany(Long id,Company company){
        Company existing = getById(id);

        if(company.getName() != null && repository.existsByName(company.getName())){
            existing.setImageUrl(company.getImageUrl());
            throw  new RuntimeException("Company Already Exists");
        }
        else {
            existing.setImageUrl(company.getImageUrl());
            existing.setName(company.getName());
           return repository.save(existing);
        }
    }

    public void deleteCompany(Long id ){
        Company existing = getById(id);

        repository.delete(existing);
    }
}
