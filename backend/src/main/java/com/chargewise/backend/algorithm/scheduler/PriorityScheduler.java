package com.chargewise.backend.algorithm.scheduler;

import com.chargewise.backend.model.Booking;

import java.util.Comparator;
import java.util.PriorityQueue;

public class PriorityScheduler {

    private PriorityQueue<Booking> queue;

    public PriorityScheduler() {

        queue = new PriorityQueue<>(
                Comparator.comparingInt(Booking::getQueuePosition)
        );
    }

    public void addBooking(Booking booking) {
        queue.offer(booking);
    }

    public Booking nextBooking() {
        return queue.poll();
    }

    public int size() {
        return queue.size();
    }
}