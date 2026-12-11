package com.ren.repositary;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.ren.entity.Car;
import com.ren.entity.CarStatus;

@Repository
public interface CarRepositary extends JpaRepository<Car, Long> {
	List<Car> findByBrand(String brand);

	List<Car> findByModel(String model);

	List<Car> findByType(String type);

	List<Car> findByStatus(CarStatus status);

	List<Car> findByBrandAndModel(String brand, String model);

	List<Car> findByPricePerDayLessThanEqual(BigDecimal price);

	List<Car> findByBrandContainingIgnoreCaseOrModelContainingIgnoreCase(String brand, String model);

}
