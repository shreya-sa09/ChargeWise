package com.chargewise.backend.algorithm.graph;

import com.chargewise.backend.model.ChargingStation;

import java.util.ArrayList;
import java.util.List;

public class GraphNode {

    private final ChargingStation station;
    private final List<Edge> neighbors;

    public GraphNode(ChargingStation station) {
        this.station = station;
        this.neighbors = new ArrayList<>();
    }

    public ChargingStation getStation() {
        return station;
    }

    public List<Edge> getNeighbors() {
        return neighbors;
    }

    public void addNeighbor(Edge edge) {
        neighbors.add(edge);
    }
}