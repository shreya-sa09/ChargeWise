package com.chargewise.backend.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "booking")
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long stationId;

    private Long vehicleId;

    private LocalDateTime bookingTime;

    private int queuePosition;

    private String status;

    public Booking() {
    }

    public Booking(Long id, Long stationId, Long vehicleId,
                   LocalDateTime bookingTime,
                   int queuePosition,
                   String status) {
        this.id = id;
        this.stationId = stationId;
        this.vehicleId = vehicleId;
        this.bookingTime = bookingTime;
        this.queuePosition = queuePosition;
        this.status = status;
    }

    public Long getId() {
        return id;
    }

    public Long getStationId() {
        return stationId;
    }

    public void setStationId(Long stationId) {
        this.stationId = stationId;
    }

    public Long getVehicleId() {
        return vehicleId;
    }

    public void setVehicleId(Long vehicleId) {
        this.vehicleId = vehicleId;
    }

    public LocalDateTime getBookingTime() {
        return bookingTime;
    }

    public void setBookingTime(LocalDateTime bookingTime) {
        this.bookingTime = bookingTime;
    }

    public int getQueuePosition() {
        return queuePosition;
    }

    public void setQueuePosition(int queuePosition) {
        this.queuePosition = queuePosition;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}