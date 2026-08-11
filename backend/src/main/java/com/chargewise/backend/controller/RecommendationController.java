package com.chargewise.backend.controller;

import com.chargewise.backend.dto.RecommendationRequest;
import com.chargewise.backend.dto.RecommendationResponse;
import com.chargewise.backend.service.RecommendationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/recommend")
@CrossOrigin(origins = "http://localhost:3000")
public class RecommendationController {

    @Autowired
    private RecommendationService recommendationService;

    @PostMapping
    public RecommendationResponse recommend(@RequestBody RecommendationRequest request) {
        return recommendationService.recommendStation(request);
    }
}