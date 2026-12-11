package com.ren.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ren.entity.Customer;
import com.ren.repositary.CustomerRepo;

@Service
public class CustomerService {

	@Autowired
	CustomerRepo customerrepo;
	
	public List<Customer> getAllCustomer() {
		return customerrepo.findAll();
	}

	public Customer getById(Long id) {
		return customerrepo.findById(id).orElseThrow(() -> new RuntimeException("customer not found"));
	}

	public List<Customer> searchByName(String name) {
		// TODO Auto-generated method stub
		return customerrepo.findByNameContainingIgnoreCase(name);
	}

	public Customer addCustomer(Customer customer) {
		return customerrepo.save(customer);
	}

	public Customer updateCustomer(Long id, Customer customer) {
		if(!customerrepo.existsById(id)) {
			throw new RuntimeException("customer not found");
		}
		
		Customer newcustomer = getById(id);
		
		newcustomer.setName(customer.getName());
		newcustomer.setEmail(customer.getEmail());
		newcustomer.setPhone(customer.getPhone());
		
		return customerrepo.save(newcustomer);
	}
	
	public Customer findOrCreateCustomer(Customer customer) {

	    Optional<Customer> existingCustomer =
	            customerrepo.getByEmail(customer.getEmail());

	    if (existingCustomer.isPresent()) {

	        Customer existing = existingCustomer.get();

	        existing.setName(customer.getName());
	        existing.setPhone(customer.getPhone());

	        return customerrepo.save(existing);
	    }

	    return customerrepo.save(customer);
	}

	public String deleteById(Long id) {
		if(!customerrepo.existsById(id)) {
			throw new RuntimeException("Customer not existed");
		}
		
		Customer customer = getById(id);
		
		customerrepo.deleteById(id);
		return "Customer deleted succesfully";
	}

}
