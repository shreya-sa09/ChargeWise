package com.chargewise.backend.dto;

import com.chargewise.backend.model.ChargingStation;

public class RecommendationResult {

    private ChargingStation station;
    private double distance;
    private double score;

    public RecommendationResult() {
    }

    public RecommendationResult(ChargingStation station,
                                double distance,
                                double score) {
        this.station = station;
        this.distance = distance;
        this.score = score;
    }

    public ChargingStation getStation() {
        return station;
    }

    public void setStation(ChargingStation station) {
        this.station = station;
    }

    public double getDistance() {
        return distance;
    }

    public void setDistance(double distance) {
        this.distance = distance;
    }

    public double getScore() {
        return score;
    }

    public void setScore(double score) {
        this.score = score;
    }
}