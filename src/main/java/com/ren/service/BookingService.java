package com.ren.service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.ren.dto.BookingRequest;
import com.ren.entity.Booking;
import com.ren.entity.BookingStatus;
import com.ren.entity.Car;
import com.ren.entity.CarStatus;
import com.ren.entity.Customer;
import com.ren.entity.PaymentStatus;
import com.ren.repositary.BookingRepo;
import com.ren.repositary.CarRepositary;
import com.ren.repositary.CustomerRepo;

import jakarta.transaction.Transactional;

@Service
public class BookingService {
	
	@Autowired
	BookingRepo bookingrepo;
	
	@Autowired
	CarRepositary carrepo;
	
	@Autowired
	CustomerRepo customerrepo;
	
	
	@Transactional
	public Booking createBooking(BookingRequest request) {
		
//		check request
		if(request == null || 
			request.getCustomerId() == null ||
			request.getCarId() == null) {
			throw new RuntimeException("Customer ID and car id are required");
		}
		
//		check customer
		Customer customer = customerrepo.findById(request.getCustomerId()).orElseThrow(() -> new RuntimeException("Customer not found"));
		
//		check car
		Car car = carrepo.findById(request.getCarId()).orElseThrow(() -> new RuntimeException("Car not found"));
		
//		check car status
		if(car.getStatus() != CarStatus.AVAILABLE) {
			throw new RuntimeException("Car is not available");
		}
		
//		validate dates
		LocalDate pickup = request.getPickupDate();
		LocalDate returned = request.getReturnDate();
		
		if(pickup == null || returned == null) {
			throw new RuntimeException("pickup and return dates are required");
		}
		
		if(pickup.isBefore(LocalDate.now())) {
			throw new RuntimeException("pickup date cannot be in the past");
		}
		
		if(!returned.isAfter(pickup)) {
			throw new RuntimeException("return date must be after pickup date");
		}
		
//		check overlapping booking
		Boolean aleradyBooked = bookingrepo.existsByCar_IdAndStatusInAndPickupDateLessThanAndReturnDateGreaterThan(
				car.getId(), List.of(
						BookingStatus.PENDING,
						BookingStatus.CONFIRMED
						), returned, pickup);
		
		if(aleradyBooked) {
			throw new RuntimeException("this car is alerady booked for the selected dates");
		}
		
//		calculate rental dates 
		long days = ChronoUnit.DAYS.between(pickup, returned);
		
//		calculate total amount
		BigDecimal totalAmount = car.getPricePerDay().multiply(BigDecimal.valueOf(days));
		
//		now create the booking
		Booking booking = new Booking();
		
		booking.setCustomer(customer);
		booking.setCar(car);
		booking.setPickupDate(pickup);
		booking.setReturnDate(returned);
		booking.setTotalDays((int) days);
		booking.setTotalAmount(totalAmount);
		booking.setStatus(BookingStatus.PENDING);
		
		// Step 1: Save booking first to generate booking ID
		Booking savedBooking = bookingrepo.save(booking);

		// Step 2: Generate invoice number immediately
		savedBooking.setInvoiceNumber("INV-" + savedBooking.getId());

		// Step 3: Save booking again with invoice number
		return bookingrepo.save(savedBooking);
	}


	public List<Booking> getAllBooking() {
		return bookingrepo.findAll();
	}


	public Booking getBookingById(Long id) {
		return bookingrepo.findById(id).orElseThrow(() -> new RuntimeException("booking not found"));
	}


	public List<Booking> getBookingByCustomerId(Long customerID) {
		
		return bookingrepo.findByCustomer_id(customerID);
	}


	public List<Booking> searchByCustomerName(String name) {
		if(name == null || name.isBlank()) {
			throw new RuntimeException("name are required");
		}
		
		
		return bookingrepo.findByCustomer_NameContainingIgnoreCase(name);
	}


	public Booking updateBooking(Long id, String status) {

	    Booking booking = bookingrepo.findById(id)
	            .orElseThrow(() -> new RuntimeException("Booking not found"));

	    BookingStatus newStatus =
	            BookingStatus.valueOf(status.toUpperCase());

	    booking.setStatus(newStatus);

	    // When admin confirms, update payment status to PAID
	    if (newStatus == BookingStatus.CONFIRMED) {
	        booking.setPaymentStatus(PaymentStatus.PAID);
	        
	    }

	    return bookingrepo.save(booking);
	}
	
	public Booking updatePayment(Long id, String paymentStatus, String paymentMethod) {

	    Booking booking = bookingrepo.findById(id)
	            .orElseThrow(() -> new RuntimeException("Booking not found"));

	    PaymentStatus status;

	    try {
	        status = PaymentStatus.valueOf(paymentStatus.trim().toUpperCase());
	    } catch (IllegalArgumentException e) {
	        throw new RuntimeException("Invalid payment status: " + paymentStatus);
	    }

	    booking.setPaymentStatus(status);
	    booking.setPaymentMethod(paymentMethod);

	    return bookingrepo.save(booking);
	}
	
	 public String deleteBooking(Long id) {

	        Booking booking = getBookingById(id);

	        bookingrepo.delete(booking);

	        return "Booking deleted successfully";
	    }

}
