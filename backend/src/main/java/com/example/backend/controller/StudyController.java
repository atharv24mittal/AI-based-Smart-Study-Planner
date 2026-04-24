package com.example.backend.controller;

import com.example.backend.model.Task;
import com.example.backend.service.DataStore;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/tasks")
public class StudyController {

    // GET ALL TASKS
    @GetMapping
    public ResponseEntity<List<Task>> getTasks() {
        return ResponseEntity.ok(DataStore.getTasks());
    }

    // ADD TASK
    @PostMapping
    public ResponseEntity<Task> addTask(@RequestBody Task task) {
        task.setId(System.currentTimeMillis());
        return ResponseEntity.ok(DataStore.addTask(task));
    }

    // UPDATE TASK
    @PutMapping("/{id}")
    public ResponseEntity<Task> updateTask(@PathVariable Long id, @RequestBody Task updatedTask) {
        updatedTask.setId(id);
        Task updated = DataStore.updateTask(updatedTask);

        if (updated == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(updated);
    }

    // DELETE TASK
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteTask(@PathVariable Long id) {
        DataStore.deleteTask(id);
        return ResponseEntity.ok("Task deleted successfully");
    }
}