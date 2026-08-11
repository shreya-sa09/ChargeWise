package com.chargewise.backend.algorithm.shortestpath;

import com.chargewise.backend.algorithm.graph.Edge;
import com.chargewise.backend.algorithm.graph.Graph;
import com.chargewise.backend.algorithm.graph.GraphNode;

import java.util.*;

public class Dijkstra {

    public Map<GraphNode, Double> shortestPaths(Graph graph, GraphNode source) {

        Map<GraphNode, Double> distance = new HashMap<>();

        PriorityQueue<Map.Entry<GraphNode, Double>> pq =
                new PriorityQueue<>(Comparator.comparingDouble(Map.Entry::getValue));

        for (GraphNode node : graph.getNodes()) {
            distance.put(node, Double.MAX_VALUE);
        }

        distance.put(source, 0.0);
        pq.offer(new AbstractMap.SimpleEntry<>(source, 0.0));

        while (!pq.isEmpty()) {

            GraphNode current = pq.poll().getKey();

            double currentDistance = distance.get(current);

            for (Edge edge : current.getNeighbors()) {

                GraphNode neighbour = edge.getDestination();

                double newDistance = currentDistance + edge.getDistance();

                if (newDistance < distance.get(neighbour)) {

                    distance.put(neighbour, newDistance);

                    pq.offer(new AbstractMap.SimpleEntry<>(neighbour, newDistance));
                }
            }
        }

        return distance;
    }
}