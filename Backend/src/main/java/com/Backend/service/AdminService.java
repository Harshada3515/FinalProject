package com.Backend.service;


import com.Backend.DTO.LoginRequest;
import com.Backend.entity.Admin;
import com.Backend.repository.AdminRepository;
import org.springframework.stereotype.Service;

@Service
public class AdminService {

    private final AdminRepository repository;

    public AdminService(AdminRepository repository) {
        this.repository = repository;
    }

    public Admin register(Admin admin){
        if (repository.findByEmail(admin.getEmail()).isPresent()) {
            throw new RuntimeException("Email already exists");
        }
        else {
            admin.setCreatedAt(java.time.LocalDateTime.now());
            Admin saved = repository.save(admin);
            saved.setPassword(null); // don't expose password
            return saved;
        }
    }

    public Admin login(LoginRequest request){
        Admin admin = repository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid Email or password"));
        if (admin.getPassword().equals(request.getPassword())) {
            admin.setPassword(null); // hide password
            return admin;
        }
        else {
            throw new RuntimeException("Invalid Email or password");
        }
    }
}