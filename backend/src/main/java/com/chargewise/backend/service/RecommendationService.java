package com.chargewise.backend.service;

import com.chargewise.backend.algorithm.RecommendationEngine;
import com.chargewise.backend.dto.RecommendationRequest;
import com.chargewise.backend.dto.RecommendationResponse;
import com.chargewise.backend.dto.RecommendationResult;
import com.chargewise.backend.model.ChargingStation;
import com.chargewise.backend.repository.ChargingStationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.chargewise.backend.dto.RecommendationResult;
import java.util.List;

@Service
public class RecommendationService {

    @Autowired
    private ChargingStationRepository stationRepository;

    private final RecommendationEngine engine = new RecommendationEngine();

    public RecommendationResponse recommendStation(RecommendationRequest request) {

    List<ChargingStation> stations = stationRepository.findAll();

    RecommendationResult result = engine.recommend(
            stations,
            request.getLatitude(),
            request.getLongitude()
    );

    if (result == null) {
        return new RecommendationResponse();
    }

    ChargingStation bestStation = result.getStation();

    RecommendationResponse response = new RecommendationResponse();

    response.setStationName(bestStation.getStationName());
    response.setAddress(bestStation.getAddress());

    response.setAvailableChargers(bestStation.getAvailableChargers());
    response.setQueueLength(bestStation.getQueueLength());

    response.setChargingSpeed(bestStation.getChargingSpeed());
    response.setPricePerUnit(bestStation.getPricePerUnit());

    response.setDistance(result.getDistance());

    response.setRecommendationScore(result.getScore());

    response.setEstimatedWaitTime(bestStation.getQueueLength() * 5);

    return response;
    }
}