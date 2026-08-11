package com.chargewise.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "charging_station")
public class ChargingStation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String stationName;
    private String address;

    private double latitude;
    private double longitude;

    private int totalChargers;
    private int availableChargers;

    private int queueLength;

    private double chargingSpeed;     // kW
    private double pricePerUnit;      // ₹/kWh

    public ChargingStation() {}

    public ChargingStation(Long id, String stationName, String address,
                           double latitude, double longitude,
                           int totalChargers, int availableChargers,
                           int queueLength,
                           double chargingSpeed,
                           double pricePerUnit) {
        this.id = id;
        this.stationName = stationName;
        this.address = address;
        this.latitude = latitude;
        this.longitude = longitude;
        this.totalChargers = totalChargers;
        this.availableChargers = availableChargers;
        this.queueLength = queueLength;
        this.chargingSpeed = chargingSpeed;
        this.pricePerUnit = pricePerUnit;
    }

    public Long getId() {
        return id;
    }

    public String getStationName() {
        return stationName;
    }

    public void setStationName(String stationName) {
        this.stationName = stationName;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public double getLatitude() {
        return latitude;
    }

    public void setLatitude(double latitude) {
        this.latitude = latitude;
    }

    public double getLongitude() {
        return longitude;
    }

    public void setLongitude(double longitude) {
        this.longitude = longitude;
    }

    public int getTotalChargers() {
        return totalChargers;
    }

    public void setTotalChargers(int totalChargers) {
        this.totalChargers = totalChargers;
    }

    public int getAvailableChargers() {
        return availableChargers;
    }

    public void setAvailableChargers(int availableChargers) {
        this.availableChargers = availableChargers;
    }

    public int getQueueLength() {
        return queueLength;
    }

    public void setQueueLength(int queueLength) {
        this.queueLength = queueLength;
    }

    public double getChargingSpeed() {
        return chargingSpeed;
    }

    public void setChargingSpeed(double chargingSpeed) {
        this.chargingSpeed = chargingSpeed;
    }

    public double getPricePerUnit() {
        return pricePerUnit;
    }

    public void setPricePerUnit(double pricePerUnit) {
        this.pricePerUnit = pricePerUnit;
    }
}