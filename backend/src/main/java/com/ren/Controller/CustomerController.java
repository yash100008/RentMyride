package com.ren.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.ren.entity.Customer;
import com.ren.service.CustomerService;

@RestController
@RequestMapping("/api/customers")
@CrossOrigin(origins = "${FRONTEND_URL:http://localhost:5173}")
public class CustomerController {
	
	@Autowired
	CustomerService customerservice;
	
	@GetMapping
	public List<Customer> getAllCustomer(){
		return customerservice.getAllCustomer();
	}
	
	//get by id
	@GetMapping("/{id}")
	public Customer getByID(@PathVariable Long id){
		return customerservice.getById(id);
	}
	
//	search customer by name
	@GetMapping("/search")
	public List<Customer> searchByName(@RequestParam String name){
		return customerservice.searchByName(name);
	}
	
	@PostMapping
	public Customer addCustomer(@RequestBody Customer customer) {
		return customerservice.addCustomer(customer);
	}
	
	@PutMapping("/{id}")
	public Customer updateCustomer(@PathVariable Long id, @RequestBody Customer customer) {
		return customerservice.updateCustomer(id, customer);
	}
	
	@PostMapping("/find-or-create")
	public Customer findOrCreateCustomer(@RequestBody Customer customer) {
	    return customerservice.findOrCreateCustomer(customer);
	}
	
	@DeleteMapping("/{id}")
	public String deleteById(@PathVariable Long id) {
		return customerservice.deleteById(id);
	}
}
