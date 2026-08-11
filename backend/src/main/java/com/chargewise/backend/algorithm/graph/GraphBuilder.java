package com.chargewise.backend.algorithm.graph;

import com.chargewise.backend.model.ChargingStation;

import java.util.List;

public class GraphBuilder {

    public Graph buildGraph(List<ChargingStation> stations) {

        Graph graph = new Graph();

        GraphNode[] nodes = new GraphNode[stations.size()];

        // Create graph nodes
        for (int i = 0; i < stations.size(); i++) {
            nodes[i] = graph.addNode(stations.get(i));
        }

        // Fully connect every station with every other station
        for (int i = 0; i < nodes.length; i++) {
            for (int j = i + 1; j < nodes.length; j++) {

                double distance = calculateDistance(
                        nodes[i].getStation().getLatitude(),
                        nodes[i].getStation().getLongitude(),
                        nodes[j].getStation().getLatitude(),
                        nodes[j].getStation().getLongitude()
                );

                graph.addEdge(nodes[i], nodes[j], distance);
            }
        }

        return graph;
    }

    private double calculateDistance(double lat1, double lon1,
                                     double lat2, double lon2) {

        final int R = 6371;

        double dLat = Math.toRadians(lat2 - lat1);
        double dLon = Math.toRadians(lon2 - lon1);

        double a =
                Math.sin(dLat / 2) * Math.sin(dLat / 2)
                        + Math.cos(Math.toRadians(lat1))
                        * Math.cos(Math.toRadians(lat2))
                        * Math.sin(dLon / 2)
                        * Math.sin(dLon / 2);

        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

        return R * c;
    }
}