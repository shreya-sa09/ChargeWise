package com.chargewise.backend.service;

import com.chargewise.backend.dto.BookingRequest;
import com.chargewise.backend.model.Booking;
import com.chargewise.backend.model.ChargingStation;
import com.chargewise.backend.model.Vehicle;
import com.chargewise.backend.repository.BookingRepository;
import com.chargewise.backend.repository.ChargingStationRepository;
import com.chargewise.backend.repository.VehicleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private VehicleRepository vehicleRepository;

    @Autowired
    private ChargingStationRepository stationRepository;

    public Booking bookSlot(BookingRequest request) {

        ChargingStation station = stationRepository.findById(request.getStationId())
                .orElseThrow(() -> new RuntimeException("Charging Station not found"));

        Vehicle vehicle = new Vehicle();

        vehicle.setOwnerName(request.getOwnerName());
        vehicle.setVehicleNumber(request.getVehicleNumber());
        vehicle.setBatteryPercentage(request.getBatteryPercentage());

        vehicle.setBatteryCapacity(50);          // Default value
        vehicle.setDesiredChargePercentage(80); // Default value

        vehicle = vehicleRepository.save(vehicle);

        Booking booking = new Booking();

        booking.setStationId(station.getId());
        booking.setVehicleId(vehicle.getId());

        booking.setBookingTime(LocalDateTime.now());

        booking.setQueuePosition(station.getQueueLength() + 1);

        booking.setStatus("BOOKED");

        station.setQueueLength(station.getQueueLength() + 1);

        stationRepository.save(station);

        return bookingRepository.save(booking);
    }
}