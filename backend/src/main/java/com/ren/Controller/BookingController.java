package com.ren.Controller;

import org.springframework.http.HttpHeaders;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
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
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ContentDisposition;
import com.ren.service.InvoiceService;

import com.ren.dto.BookingRequest;
import com.ren.entity.Booking;
import com.ren.service.BookingService;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "${FRONTEND_URL:http://localhost:5173}")
public class BookingController {
	
	@Autowired
	BookingService bookingservice;
	
	@Autowired
	InvoiceService invoiceservice;
	
	@PostMapping
	public Booking createBooking(@RequestBody BookingRequest request) {
		return bookingservice.createBooking(request);
	}
	
//	get all booking
	@GetMapping
	public List<Booking> getAllBooking(){
		return bookingservice.getAllBooking();
	}
	
//	get booking by id
	@GetMapping("/{id}")
	public Booking getBookingById(@PathVariable Long id){
		return bookingservice.getBookingById(id);
	}
	
//	get booking by customer id
	@GetMapping("/customer/{customer}")
	public List<Booking> getBookingByCustomerId(@PathVariable Long customerID){
		return bookingservice.getBookingByCustomerId(customerID);
	}
	
//	search booking by name
	@GetMapping("/search")
	public List<Booking> searchByCustomerName(@RequestParam String name){
		return bookingservice.searchByCustomerName(name);
	}
	
//	update booking status
	@PutMapping("/{id}/status")
	public Booking updateBooking(@PathVariable Long id, @RequestParam String status) {
		return bookingservice.updateBooking(id,status);
	}
	
	@PutMapping("/{id}/payment")
	public Booking updatePayment(
	        @PathVariable Long id,
	        @RequestParam String paymentStatus,
	        @RequestParam String paymentMethod) {

	    return bookingservice.updatePayment(
	            id, paymentStatus, paymentMethod
	    );
	}
	
	@GetMapping("/{id}/invoice")
	public ResponseEntity<byte[]> downloadInvoice(@PathVariable Long id)
	        throws Exception {

	    byte[] pdf = invoiceservice.generateInvoice(id);

	    HttpHeaders headers = new HttpHeaders();

	    headers.setContentType(MediaType.APPLICATION_PDF);

	    headers.setContentDisposition(
	        ContentDisposition.attachment()
	            .filename("invoice-" + id + ".pdf")
	            .build()
	    );

	    return new ResponseEntity<>(
	        pdf, headers, HttpStatus.OK);
	}
	
	 // 7. Delete Booking
    @DeleteMapping("/{id}")
    public String deleteBooking(@PathVariable Long id) {

        return bookingservice.deleteBooking(id);
    }
}
