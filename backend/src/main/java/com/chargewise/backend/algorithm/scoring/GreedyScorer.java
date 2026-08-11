package com.chargewise.backend.algorithm.scoring;

import com.chargewise.backend.model.ChargingStation;

public class GreedyScorer {

    public double calculateScore(ChargingStation station, double distance) {

        double score = 100;

        // Distance (40%)
        score -= distance * 2;

        // Queue Length (30%)
        score -= station.getQueueLength() * 5;

        // Charging Speed (20%)
        score += station.getChargingSpeed() / 20.0;

        // Price (10%)
        score -= station.getPricePerUnit() / 5.0;

        // Available Chargers Bonus
        score += station.getAvailableChargers() * 2;

        return Math.max(score, 0);
    }
}