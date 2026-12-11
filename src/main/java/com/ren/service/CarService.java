package com.ren.service;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ren.entity.Car;
import com.ren.entity.CarStatus;
import com.ren.repositary.CarRepositary;

@Service
public class CarService {
	@Autowired
	CarRepositary carrepo;

	public List<Car> getAll() {
		
		return carrepo.findAll();
	}

	public Car getById(Long id) {
		return carrepo.findById(id).orElseThrow(() -> new RuntimeException("Car not found"));
	}

	public List<Car> searchCars(String keyword) {
		
		return carrepo.findByBrandContainingIgnoreCaseOrModelContainingIgnoreCase(keyword, keyword);
	}

	public List<Car> getAvailableCar() {
		
		return carrepo.findByStatus(CarStatus.AVAILABLE);
	}

	public List<Car> getByBrand(String brand) {
		return carrepo.findByBrand(brand);
	}

	public List<Car> getByPrice(BigDecimal price) {
		// TODO Auto-generated method stub
		return carrepo.findByPricePerDayLessThanEqual(price);
	}

	public Car addCar(Car car) {
		// TODO Auto-generated method stub
		return carrepo.save(car);
	}

	public Car updateCar(Long id, Car newCar) {

	    Car oldCar = getById(id);

	    oldCar.setBrand(newCar.getBrand());
	    oldCar.setModel(newCar.getModel());
	    oldCar.setType(newCar.getType());
	    oldCar.setPricePerDay(newCar.getPricePerDay());
	    oldCar.setRegistrationNo(newCar.getRegistrationNo());
	    oldCar.setStatus(newCar.getStatus());
	    oldCar.setImageUrl(newCar.getImageUrl());

	    return carrepo.save(oldCar);
	}
	
	   // Delete car
    public String deleteCar(Long id) {

        Car car = getById(id);

        carrepo.delete(car);

        return "Car deleted successfully";
    }
	

	}

