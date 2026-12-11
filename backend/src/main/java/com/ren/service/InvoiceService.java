
package com.ren.service;

import java.io.ByteArrayOutputStream;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.lowagie.text.Document;
import com.lowagie.text.Font;
import com.lowagie.text.FontFactory;
import com.lowagie.text.Paragraph;
import com.lowagie.text.Element;
import com.lowagie.text.pdf.PdfWriter;
import com.ren.entity.Booking;
import com.ren.entity.BookingStatus;
import com.ren.repositary.BookingRepo;

@Service
public class InvoiceService {

    private final BookingRepo bookingrepo;

    public InvoiceService(BookingRepo bookingrepo) {
        this.bookingrepo = bookingrepo;
    }

    @Transactional(readOnly = true)
    public byte[] generateInvoice(Long bookingId) throws Exception {

        Booking booking = bookingrepo.findById(bookingId)
                .orElseThrow(() ->
                    new RuntimeException("Booking not found"));

        if (booking.getInvoiceNumber() == null) {
            throw new RuntimeException("Invoice number not generated");
        }

        if (booking.getInvoiceNumber() == null) {
            throw new RuntimeException("Invoice number not generated");
        }

        ByteArrayOutputStream output = new ByteArrayOutputStream();

        Document document = new Document();

        PdfWriter.getInstance(document, output);

        document.open();

        Font titleFont = FontFactory.getFont(
                FontFactory.HELVETICA_BOLD, 20);

        Font headingFont = FontFactory.getFont(
                FontFactory.HELVETICA_BOLD, 14);

        // Company heading
        Paragraph title = new Paragraph(
                "RENT MY RIDE", titleFont);

        title.setAlignment(Element.ALIGN_CENTER);
        document.add(title);

        Paragraph subtitle = new Paragraph(
                "CAR RENTAL INVOICE");

        subtitle.setAlignment(Element.ALIGN_CENTER);
        document.add(subtitle);

        document.add(new Paragraph(" "));

        // Invoice details
        document.add(new Paragraph(
                "Invoice Number: " + booking.getInvoiceNumber()));

        document.add(new Paragraph(
                "Booking ID: " + booking.getId()));

        document.add(new Paragraph(" "));

        // Customer details
        document.add(new Paragraph(
                "CUSTOMER DETAILS", headingFont));

        document.add(new Paragraph(
                "Name: " + booking.getCustomer().getName()));

        document.add(new Paragraph(
                "Email: " + booking.getCustomer().getEmail()));

        document.add(new Paragraph(
                "Phone: " + booking.getCustomer().getPhone()));

        document.add(new Paragraph(" "));

        // Car details
        document.add(new Paragraph(
                "CAR DETAILS", headingFont));

        document.add(new Paragraph(
                "Brand: " + booking.getCar().getBrand()));

        document.add(new Paragraph(
                "Model: " + booking.getCar().getModel()));

        document.add(new Paragraph(
                "Registration Number: "
                + booking.getCar().getRegistrationNo()));

        document.add(new Paragraph(" "));

        // Rental details
        document.add(new Paragraph(
                "RENTAL DETAILS", headingFont));

        document.add(new Paragraph(
                "Pickup Date: " + booking.getPickupDate()));

        document.add(new Paragraph(
                "Return Date: " + booking.getReturnDate()));

        document.add(new Paragraph(
                "Total Days: " + booking.getTotalDays()));

        document.add(new Paragraph(
                "Price Per Day: Rs. "
                + booking.getCar().getPricePerDay()));

        document.add(new Paragraph(" "));

        // Payment details
        document.add(new Paragraph(
                "PAYMENT DETAILS", headingFont));

        document.add(new Paragraph(
                "Total Amount: Rs. " + booking.getTotalAmount()));

        document.add(new Paragraph(
                "Payment Status: "
                + booking.getPaymentStatus()));

        document.add(new Paragraph(
                "Payment Method: "
                + booking.getPaymentMethod()));

        document.add(new Paragraph(" "));

        Paragraph footer = new Paragraph(
                "Thank you for choosing Rent My Ride!");

        footer.setAlignment(Element.ALIGN_CENTER);
        document.add(footer);

        document.close();

        return output.toByteArray();
    }
}

