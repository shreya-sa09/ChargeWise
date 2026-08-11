package com.chargewise.backend.dto;

public class RecommendationRequest {

    private double latitude;
    private double longitude;
    private double batteryPercentage;

    public RecommendationRequest() {
    }

    public RecommendationRequest(double latitude, double longitude, double batteryPercentage) {
        this.latitude = latitude;
        this.longitude = longitude;
        this.batteryPercentage = batteryPercentage;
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

    public double getBatteryPercentage() {
        return batteryPercentage;
    }

    public void setBatteryPercentage(double batteryPercentage) {
        this.batteryPercentage = batteryPercentage;
    }
}