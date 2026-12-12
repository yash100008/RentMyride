package com.ren.Controller;

import java.math.BigDecimal;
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

import com.ren.entity.Car;
import com.ren.service.CarService;

@RestController
@RequestMapping("api/cars")
@CrossOrigin(origins = "${FRONTEND_URL:http://localhost:5173}")
public class CarController {
        
	@Autowired
	CarService carservice;
	
	@GetMapping
	public List<Car> getAll(){
		return carservice.getAll();
	}
	
	@GetMapping("/{id}")
	public Car getById(@PathVariable Long id) {
		return carservice.getById(id);
	}
	
	@GetMapping("/search")
	public List<Car> searchCars(@RequestParam String keyword){
		return carservice.searchCars(keyword);
	}
	
	@GetMapping("/available")
	public List<Car> getAvailableCar(){
		return carservice.getAvailableCar();
	}
	
//	get car by the brand
	@GetMapping("/brand/{brand}")
	public List<Car> getByBrand(@PathVariable String brand){
		return carservice.getByBrand(brand);
	}
	
	@GetMapping("/price")
	public List<Car> getByPrice(@RequestParam BigDecimal price){
		return carservice.getByPrice(price);
	}
	
	  // Add new car
    @PostMapping
    public Car addCar(@RequestBody Car car) {
        return carservice.addCar(car);
    }

    // Update car
    @PutMapping("/{id}")
    public Car updateCar(
            @PathVariable Long id,
            @RequestBody Car car) {
        return carservice.updateCar(id, car);
    }

    // Delete car
    @DeleteMapping("/{id}")
    public String deleteCar(@PathVariable Long id) {
        return carservice.deleteCar(id);
    }
	
}
