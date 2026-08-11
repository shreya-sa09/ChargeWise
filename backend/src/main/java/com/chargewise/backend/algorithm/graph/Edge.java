package com.chargewise.backend.algorithm.graph;

public class Edge {

    private final GraphNode destination;
    private final double distance;

    public Edge(GraphNode destination, double distance) {
        this.destination = destination;
        this.distance = distance;
    }

    public GraphNode getDestination() {
        return destination;
    }

    public double getDistance() {
        return distance;
    }
}