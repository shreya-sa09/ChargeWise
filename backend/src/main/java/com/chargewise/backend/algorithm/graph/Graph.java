package com.chargewise.backend.algorithm.graph;

import com.chargewise.backend.model.ChargingStation;

import java.util.ArrayList;
import java.util.List;

public class Graph {

    private final List<GraphNode> nodes;

    public Graph() {
        this.nodes = new ArrayList<>();
    }

    public GraphNode addNode(ChargingStation station) {
        GraphNode node = new GraphNode(station);
        nodes.add(node);
        return node;
    }

    public void addEdge(GraphNode source, GraphNode destination, double distance) {
        source.addNeighbor(new Edge(destination, distance));
        destination.addNeighbor(new Edge(source, distance));
    }

    public List<GraphNode> getNodes() {
        return nodes;
    }
}