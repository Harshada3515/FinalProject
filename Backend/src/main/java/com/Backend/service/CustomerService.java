package com.Backend.service;

import com.Backend.DTO.LoginRequest;
import com.Backend.entity.Customer;
import com.Backend.repository.CustomerRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CustomerService {

    private final CustomerRepository customerRepository;

    public CustomerService(CustomerRepository customerRepository) {
        this.customerRepository = customerRepository;
    }


    public Customer register(Customer customer){
        if (customerRepository.findByEmail(customer.getEmail()).isPresent()) {
            throw new RuntimeException("Email already exists");
        }
        else {
            customer.setCreatedAt(java.time.LocalDateTime.now());
            Customer saved = customerRepository.save(customer);
            saved.setPassword(null); // don't expose password
            return saved;
        }
    }

    public Customer login(LoginRequest request){
        Customer c = customerRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid Email or password"));

        if (c.getPassword().equals(request.getPassword())) {
            c.setPassword(null); // hide password
            return c;
        }
        else {
            throw new RuntimeException("Invalid Email or password");
        }
    }

    public Customer getById(Long id){
        return customerRepository.findById(id)
                .map(c -> {
                    c.setPassword(null);
                    return c;
                })
                .orElseThrow(()-> new RuntimeException("Customer Not Found"));
    }

    public List<Customer> getAll(){
        List<Customer> all = customerRepository.findAll();
        return all;
    }
}
