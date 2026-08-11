package com.chargewise.backend.algorithm;

import com.chargewise.backend.algorithm.graph.Graph;
import com.chargewise.backend.algorithm.graph.GraphBuilder;
import com.chargewise.backend.algorithm.graph.GraphNode;
import com.chargewise.backend.algorithm.scoring.GreedyScorer;
import com.chargewise.backend.algorithm.shortestpath.Dijkstra;
import com.chargewise.backend.dto.RecommendationResult;
import com.chargewise.backend.model.ChargingStation;

import java.util.Comparator;
import java.util.List;
import java.util.Map;

public class RecommendationEngine {

    private final GreedyScorer scorer = new GreedyScorer();

    public RecommendationResult recommend(List<ChargingStation> stations,
                                          double userLatitude,
                                          double userLongitude) {

        if (stations == null || stations.isEmpty()) {
            return null;
        }

        Graph graph = new GraphBuilder().buildGraph(stations);

        GraphNode source = graph.getNodes().stream()
                .min(Comparator.comparingDouble(node ->
                        distance(
                                userLatitude,
                                userLongitude,
                                node.getStation().getLatitude(),
                                node.getStation().getLongitude())))
                .orElse(null);

        if (source == null) {
            return null;
        }

        Dijkstra dijkstra = new Dijkstra();

        Map<GraphNode, Double> shortestPaths =
                dijkstra.shortestPaths(graph, source);

        GraphNode bestNode = null;
        double bestScore = Double.NEGATIVE_INFINITY;
        double bestDistance = 0;

        for (Map.Entry<GraphNode, Double> entry : shortestPaths.entrySet()) {

            double score = scorer.calculateScore(
                    entry.getKey().getStation(),
                    entry.getValue()
            );

            if (score > bestScore) {
                bestScore = score;
                bestNode = entry.getKey();
                bestDistance = entry.getValue();
            }
        }

        return new RecommendationResult(
                bestNode.getStation(),
                bestDistance,
                bestScore
        );
    }

    private double distance(double lat1, double lon1,
                            double lat2, double lon2) {

        double dLat = lat1 - lat2;
        double dLon = lon1 - lon2;

        return Math.sqrt(dLat * dLat + dLon * dLon);
    }
}