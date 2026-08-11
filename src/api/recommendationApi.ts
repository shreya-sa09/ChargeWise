import axios from "axios";

const API = "http://localhost:8080/api/recommend";

export interface RecommendationRequest {
    latitude: number;
    longitude: number;
    batteryPercentage: number;
}

export interface RecommendationResponse {
    stationName: string;
    address: string;
    distance: number;
    recommendationScore: number;
    availableChargers: number;
    queueLength: number;
    estimatedWaitTime: number;
    chargingSpeed: number;
    pricePerUnit: number;
}

export async function getRecommendation(
    request: RecommendationRequest
): Promise<RecommendationResponse> {

    const response = await axios.post(API, request);

    return response.data;
}