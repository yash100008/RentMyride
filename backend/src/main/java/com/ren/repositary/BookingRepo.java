package com.ren.repositary;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.ren.entity.Booking;
import com.ren.entity.BookingStatus;

@Repository
public interface BookingRepo extends JpaRepository<Booking, Long> {
	List<Booking> findByCustomer_id(Long customerId);
	
	List<Booking> findByCar_Id(Long carId);
	
	List<Booking> findByStatus(BookingStatus status);
	
	List<Booking> findByCustomer_NameContainingIgnoreCase(String name);
	
	boolean existsByCar_IdAndStatusInAndPickupDateLessThanAndReturnDateGreaterThan(
	        Long carId,
	        List<BookingStatus> statuses,
	        LocalDate returnDate,
	        LocalDate pickupDate
	);
}
