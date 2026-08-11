package com.chargewise.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "vehicle")
public class Vehicle {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String vehicleNumber;

    private String ownerName;

    private double batteryPercentage;

    private double batteryCapacity;

    private double desiredChargePercentage;

    public Vehicle() {
    }

    public Vehicle(Long id, String vehicleNumber, String ownerName,
                   double batteryPercentage,
                   double batteryCapacity,
                   double desiredChargePercentage) {
        this.id = id;
        this.vehicleNumber = vehicleNumber;
        this.ownerName = ownerName;
        this.batteryPercentage = batteryPercentage;
        this.batteryCapacity = batteryCapacity;
        this.desiredChargePercentage = desiredChargePercentage;
    }

    public Long getId() {
        return id;
    }

    public String getVehicleNumber() {
        return vehicleNumber;
    }

    public void setVehicleNumber(String vehicleNumber) {
        this.vehicleNumber = vehicleNumber;
    }

    public String getOwnerName() {
        return ownerName;
    }

    public void setOwnerName(String ownerName) {
        this.ownerName = ownerName;
    }

    public double getBatteryPercentage() {
        return batteryPercentage;
    }

    public void setBatteryPercentage(double batteryPercentage) {
        this.batteryPercentage = batteryPercentage;
    }

    public double getBatteryCapacity() {
        return batteryCapacity;
    }

    public void setBatteryCapacity(double batteryCapacity) {
        this.batteryCapacity = batteryCapacity;
    }

    public double getDesiredChargePercentage() {
        return desiredChargePercentage;
    }

    public void setDesiredChargePercentage(double desiredChargePercentage) {
        this.desiredChargePercentage = desiredChargePercentage;
    }
}