package com.example.backend.controller;

import com.example.backend.model.Task;
import com.example.backend.service.AIScheduler;
import com.example.backend.service.NotificationService;
import com.example.backend.service.DataStore;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api")
public class UtilityController {

    // AI SCHEDULER
    @PostMapping("/schedule")
    public ResponseEntity<List<String>> generateSchedule() {
        return ResponseEntity.ok(
                AIScheduler.generateSchedule(DataStore.getTasks()));
    }

    // NOTIFICATIONS
    @GetMapping("/notifications")
    public ResponseEntity<List<Task>> getNotifications() {
        return ResponseEntity.ok(
                NotificationService.getPendingTasks(DataStore.getTasks()));
    }
}