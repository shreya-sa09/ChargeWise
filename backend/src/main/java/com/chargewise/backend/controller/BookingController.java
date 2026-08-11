package com.chargewise.backend.controller;

import com.chargewise.backend.dto.BookingRequest;
import com.chargewise.backend.model.Booking;
import com.chargewise.backend.service.BookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "http://localhost:5173")
public class BookingController {

    @Autowired
    private BookingService bookingService;

    @PostMapping
    public Booking bookSlot(@RequestBody BookingRequest request) {
        return bookingService.bookSlot(request);
    }
}